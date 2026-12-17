package in.shreehd.showroom.identity;

import java.security.*;
import java.util.*;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1")
class AccountLinks {
    private final JdbcClient sql;
    private final Accounts accounts;
    private final PasswordEncoder passwords;
    private final AccountDelivery delivery;
    private final SecureRandom random = new SecureRandom();

    AccountLinks(JdbcClient sql, Accounts accounts, PasswordEncoder passwords, AccountDelivery delivery) {
        this.sql = sql;
        this.accounts = accounts;
        this.passwords = passwords;
        this.delivery = delivery;
    }

    @PostMapping("/admin/invitations")
    @PreAuthorize("hasAuthority('users:manage')")
    @Transactional
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void invite(@RequestParam @Email @NotBlank @Size(max=254) String email, Authentication actor) {
        issue(Accounts.normalize(email), "invite");
        accounts.audit(actor.getName(), "CUSTOMER_INVITATION_REQUESTED");
    }

    @PostMapping("/auth/forgot-password")
    @Transactional
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void recover(@RequestParam @Email @NotBlank @Size(max=254) String email) {
        issue(Accounts.normalize(email), "reset");
    }

    private void issue(String address, String purpose) {
        var status = sql.sql("select enabled from users where email=? for update")
                .param(address).query(Boolean.class).optional();
        boolean invite = purpose.equals("invite");
        if (invite ? status.isPresent() : !status.orElse(false)) return;
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String token = HexFormat.of().formatHex(bytes);
        sql.sql("""
                insert into access_links(digest,email,purpose,expires_at)
                values(?,?,?,now()+make_interval(mins=>?))
                on conflict(email,purpose) do update set digest=excluded.digest,expires_at=excluded.expires_at
                """).params(digest(token),address,purpose,invite ? 1440 : 20).update();
        delivery.deliver(address,purpose,token);
    }

    private byte[] digest(String token) {
        try {
            return SecondFactor.hashCodeValue(token);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException(ex);
        }
    }

    @PostMapping("/auth/complete")
    @Transactional
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void complete(@RequestParam @Pattern(regexp="invite|reset") String purpose,
                         @RequestParam @Pattern(regexp="[a-f0-9]{64}") String token,
                         @RequestParam @Size(min=16,max=256) String password) {
        String email = sql.sql("""
                delete from access_links where digest=? and purpose=? and expires_at>now() returning email
                """).params(digest(token),purpose).query(String.class).optional()
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.GONE));
        if (!ProvisionAdmin.strong(password,email)) throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_CONTENT);
        String encoded = passwords.encode(password);
        if (purpose.equals("invite")) {
            sql.sql("select enroll_customer(?,?)").params(email,encoded).query(rs -> { rs.next(); });
            accounts.audit(email,"CUSTOMER_EMAIL_VERIFIED");
        } else {
            int updated = sql.sql("""
                    update users set password_hash=?, verified_at=coalesce(verified_at,now()), version=version+1
                    where email=? and enabled
                    """).params(encoded,email).update();
            if (updated != 1) throw new ResponseStatusException(HttpStatus.GONE);
            accounts.audit(email,"PASSWORD_RESET");
        }
    }

    @Scheduled(fixedDelay=3600000)
    void expire() {
        sql.sql("delete from access_links where expires_at<=now()").update();
    }
}
