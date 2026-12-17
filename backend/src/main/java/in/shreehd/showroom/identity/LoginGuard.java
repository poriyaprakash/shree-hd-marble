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
    private record Failures(int count, long retryAt) {}
    private final Cache<String, Failures> delays = Caffeine.newBuilder()
            .maximumSize(10000).expireAfterWrite(Duration.ofMinutes(10)).build();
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
        if ("POST".equals(req.getMethod()) && req.getRequestURI().equals("/api/v1/customer/inquiries")
                && session!=null && !permit("inquiries:"+session.getId(),attempts)) {
            Problems.reject(res,429,"TRY_LATER");
            return;
        }
        if ("POST".equals(req.getMethod()) && req.getRequestURI().startsWith("/api/v1/auth/")) {
            var path = req.getRequestURI();
            boolean login = path.endsWith("/login");
            if (path.endsWith("/forgot-password") || path.endsWith("/complete")) {
                String mailbox = Accounts.normalize(req.getParameter("email"));
                if (!permit("links:" + req.getRemoteAddr(), attempts * 5L)
                        || (!mailbox.isEmpty() && !permit("reset:" + mailbox, 3))) {
                    Problems.reject(res, 429, "TRY_LATER");
                    return;
                }
            }
            if (login || path.endsWith("/mfa")) {
                var email = Accounts.normalize(req.getParameter("username"));
                String key = login ? "login:" + email : "mfa:" + (session == null ? "" : session.getId());
                Failures failures = delays.getIfPresent(key);
                if ((failures != null && failures.retryAt() > System.currentTimeMillis()) || !permit("client:" + req.getRemoteAddr(), 10L * attempts) || !permit(key, attempts)) {
                    Problems.reject(res, 429, "TRY_LATER");
                    return;
                }
                String password = req.getParameter("password");
                if (login && (email.length() > 254 || password == null || password.length() > 256)) {
                    Problems.reject(res, 401, "SIGN_IN_FAILED");
                    return;
                }
                chain.doFilter(req, res);
                if (res.getStatus() == 401) {
                    delays.asMap().compute(key, (ignored, previous) -> {
                        int n = previous == null ? 1 : previous.count() + 1;
                        long delay = n < 4 ? 0 : 1000L << Math.min(6, n - 4);
                        return new Failures(n, System.currentTimeMillis() + delay);
                    });
                } else if (res.getStatus() == 204) {
                    delays.invalidate(key);
                }
                return;
            }
        }
        chain.doFilter(req, res);
    }
}
