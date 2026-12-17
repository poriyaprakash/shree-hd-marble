package in.shreehd.showroom.identity;

import jakarta.servlet.http.*;
import java.io.IOException;
import java.security.GeneralSecurityException;
import java.util.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.csrf.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
class SessionApi {
    private final Accounts accounts;
    private final SecondFactor factor;
    private final HttpSessionSecurityContextRepository contexts;

    SessionApi(Accounts accounts, SecondFactor factor, HttpSessionSecurityContextRepository contexts) {
        this.accounts = accounts;
        this.factor = factor;
        this.contexts = contexts;
    }

    record Token(String header, String token) {}
    record Identity(String email, boolean pending, List<String> roles, List<String> permissions) {}

    @GetMapping("/csrf")
    Token csrf(CsrfToken token) {
        return new Token(token.getHeaderName(), token.getToken());
    }

    @GetMapping("/me")
    Identity me(Authentication authentication) {
        var names = authentication.getAuthorities().stream().map(a -> a.getAuthority()).toList();
        return new Identity(authentication.getName(), names.contains("MFA_PENDING"),
                names.stream().filter(n -> n.startsWith("ROLE_")).map(n -> n.substring(5)).toList(),
                names.stream().filter(n -> n.contains(":")).sorted().toList());
    }

    @PostMapping("/mfa")
    @PreAuthorize("hasAuthority('MFA_PENDING')")
    void verify(@RequestParam String code, Authentication authentication, HttpServletRequest request,
                HttpServletResponse response) throws GeneralSecurityException, IOException {
        var account = accounts.find(authentication.getName());
        if (!factor.consume(account, code)) {
            accounts.audit(account.email(), "MFA_REJECTED");
            Problems.reject(response, 401, "INVALID_CODE");
            return;
        }
        var authorities = new ArrayList<SimpleGrantedAuthority>();
        accounts.verifySession(account, request.getSession(false).getId())
                .forEach(permission -> authorities.add(new SimpleGrantedAuthority(permission)));
        account.roles().forEach(role -> authorities.add(new SimpleGrantedAuthority("ROLE_" + role)));
        authorities.add(new SimpleGrantedAuthority("SHOWROOM"));
        var verified = UsernamePasswordAuthenticationToken.authenticated(account.email(), null, authorities);
        var context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(verified);
        request.changeSessionId();
        new HttpSessionCsrfTokenRepository().saveToken(null, request, response);
        accounts.audit(account.email(), "MFA_ACCEPTED");
        SecurityContextHolder.setContext(context);
        contexts.saveContext(context, request, response);
        response.setStatus(204);
    }
}
