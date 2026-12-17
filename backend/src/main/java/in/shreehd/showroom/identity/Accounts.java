package in.shreehd.showroom.identity;

import java.util.List;
import java.util.Locale;
import java.util.UUID;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
class Accounts implements UserDetailsService {
    record Account(UUID id, String email, String hash, boolean enabled, byte[] secret, List<String> roles) {}

    private final JdbcClient sql;

    Accounts(JdbcClient sql) {
        this.sql = sql;
    }

    static String normalize(String email) {
        return email == null ? "" : email.strip().toLowerCase(Locale.ROOT);
    }

    Account find(String email) {
        var row = sql.sql("select id,email,password_hash,enabled,totp_secret from users where email = ?")
                .param(normalize(email))
                .query((rs, i) -> new Account(rs.getObject(1, UUID.class), rs.getString(2),
                        rs.getString(3), rs.getBoolean(4), rs.getBytes(5), List.of()))
                .optional().orElseThrow(() -> new UsernameNotFoundException("Unknown login"));
        var roles = sql.sql("select role from user_roles where user_id = ? order by role")
                .param(row.id()).query(String.class).list();
        return new Account(row.id(), row.email(), row.hash(), row.enabled(), row.secret(), roles);
    }

    @Override
    public UserDetails loadUserByUsername(String email) {
        var user = find(email);
        boolean customer = user.roles().equals(List.of("CUSTOMER"));
        boolean invalid = user.roles().isEmpty() || (!customer &&
                (user.secret() == null || user.roles().contains("CUSTOMER")));
        return User.withUsername(user.email()).password(user.hash())
                .disabled(!user.enabled() || invalid)
                .authorities(customer ? new String[]{"ROLE_CUSTOMER", "SHOWROOM"} : new String[]{"MFA_PENDING"}).build();
    }

    void audit(String email, String event) {
        sql.sql("insert into security_events(user_id,event) values ((select id from users where email=?),?)")
                .params(normalize(email), event).update();
    }
}
