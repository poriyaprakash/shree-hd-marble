package in.shreehd.showroom.identity;

import com.github.benmanes.caffeine.cache.*;
import io.github.bucket4j.Bucket;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.time.Duration;
import org.springframework.web.filter.OncePerRequestFilter;

final class LoginGuard extends OncePerRequestFilter {
    private final Cache<String, Bucket> limits = Caffeine.newBuilder()
            .maximumSize(10000).expireAfterAccess(Duration.ofMinutes(15)).build();
    private final Duration maximum;
    private final int attempts;

    LoginGuard(Duration maximum, int attempts) {
        this.maximum = maximum;
        this.attempts = attempts;
    }

    private boolean permit(String key, long capacity) {
        return limits.get(key, ignored -> Bucket.builder()
                .addLimit(b -> b.capacity(capacity).refillGreedy(capacity, Duration.ofMinutes(5)))
                .build()).tryConsume(1);
    }

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws IOException, ServletException {
        var session = req.getSession(false);
        if (session != null && System.currentTimeMillis() - session.getCreationTime() >= maximum.toMillis()) {
            session.invalidate();
            org.springframework.security.core.context.SecurityContextHolder.clearContext();
            Problems.reject(res, 401, "SESSION_EXPIRED");
            return;
        }
        if ("POST".equals(req.getMethod()) && req.getRequestURI().startsWith("/api/v1/auth/")) {
            var path = req.getRequestURI();
            boolean login = path.endsWith("/login");
            if (login || path.endsWith("/mfa")) {
                var email = Accounts.normalize(req.getParameter("username"));
                String key = login ? "login:" + email : "mfa:" + (session == null ? "" : session.getId());
                if (!permit("client:" + req.getRemoteAddr(), 10L * attempts) || !permit(key, attempts)) {
                    Problems.reject(res, 429, "TRY_LATER");
                    return;
                }
                String password = req.getParameter("password");
                if (login && (email.length() > 254 || password == null || password.length() > 256)) {
                    Problems.reject(res, 401, "SIGN_IN_FAILED");
                    return;
                }
            }
        }
        chain.doFilter(req, res);
    }
}
