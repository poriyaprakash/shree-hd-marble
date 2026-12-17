package in.shreehd.showroom.identity;

import java.time.Duration;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.argon2.Argon2PasswordEncoder;
import org.springframework.security.crypto.password.*;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.context.*;
import org.springframework.security.web.header.writers.StaticHeadersWriter;

@Configuration
@EnableMethodSecurity
class Security {
    enum Mode { PRIVATE, PUBLIC }

    @Bean
    PasswordEncoder passwords() {
        return new DelegatingPasswordEncoder("argon2id",
                Map.of("argon2id", new Argon2PasswordEncoder(16, 32, 1, 65536, 3)));
    }

    @Bean
    HttpSessionSecurityContextRepository contexts() {
        return new HttpSessionSecurityContextRepository();
    }

    @Bean
    SecurityFilterChain chain(HttpSecurity http, Accounts accounts, HttpSessionSecurityContextRepository contexts,
            @Value("${showroom.mode}") Mode mode, @Value("${showroom.max-age}") Duration maxAge,
            @Value("${showroom.login-limit}") int limit) throws Exception {
        String login = "/api/v1/auth/login";
        return http.securityContext(c -> c.securityContextRepository(contexts))
                .addFilterAfter(new LoginGuard(maxAge, limit), org.springframework.security.web.csrf.CsrfFilter.class)
                .requestCache(c -> c.disable())
                .headers(h -> h.contentSecurityPolicy(c -> c.policyDirectives("default-src 'none'; frame-ancestors 'none'"))
                        .addHeaderWriter(new StaticHeadersWriter("Permissions-Policy", "camera=(), microphone=(), geolocation=()"))
                        .addHeaderWriter(new StaticHeadersWriter("Referrer-Policy", "no-referrer")))
                .authorizeHttpRequests(a -> {
                    a.requestMatchers(HttpMethod.GET, "/api/v1/auth/csrf").permitAll()
                            .requestMatchers(HttpMethod.POST, login, "/api/v1/auth/forgot-password", "/api/v1/auth/complete").permitAll()
                            .requestMatchers(HttpMethod.POST, "/api/v1/admin/invitations").hasAuthority("users:manage")
                            .requestMatchers(HttpMethod.POST, "/api/v1/auth/mfa").hasAuthority("MFA_PENDING")
                            .requestMatchers(HttpMethod.GET, "/api/v1/admin/security/events").hasAuthority("audit:read")
                            .requestMatchers(HttpMethod.GET, "/api/v1/auth/me").authenticated();
                    a.requestMatchers(HttpMethod.GET,"/api/v1/admin/products","/api/v1/admin/categories").hasAuthority("product:read")
                            .requestMatchers(HttpMethod.POST,"/api/v1/admin/products","/api/v1/admin/categories").hasAuthority("product:publish")
                            .requestMatchers("/api/v1/admin/inventory").hasAuthority("inventory:read");
                    a.requestMatchers("/api/v1/customer/shortlist","/api/v1/customer/inquiries").hasAuthority("SHOWROOM")
                            .requestMatchers(HttpMethod.GET,"/api/v1/admin/inquiries").hasAuthority("inquiry:read")
                            .requestMatchers(HttpMethod.POST,"/api/v1/admin/inquiries").hasAuthority("inquiry:update");
                    String[] published = {"/api/v1/public/home","/api/v1/public/categories","/api/v1/public/products",
                            "/api/v1/public/products/*","/api/v1/public/images/*"};
                    if (mode == Mode.PUBLIC) {
                        a.requestMatchers(HttpMethod.GET, published).permitAll();
                    } else {
                        a.requestMatchers(HttpMethod.GET, published).hasAuthority("SHOWROOM");
                    }
                    a.anyRequest().denyAll();
                })
                .formLogin(f -> f.loginPage("/").loginProcessingUrl(login)
                        .successHandler((req, res, auth) -> {
                            accounts.audit(auth.getName(), "PASSWORD_ACCEPTED");
                            res.setStatus(204);
                        })
                        .failureHandler((req, res, ex) -> {
                            accounts.audit(req.getParameter("username"), "PASSWORD_REJECTED");
                            Problems.reject(res, 401, "SIGN_IN_FAILED");
                        }))
                .logout(l -> l.logoutUrl("/api/v1/auth/logout")
                        .logoutSuccessHandler((req, res, auth) -> {
                            if (auth != null) accounts.audit(auth.getName(), "LOGOUT");
                            res.setStatus(204);
                        }))
                .exceptionHandling(e -> e.authenticationEntryPoint((req, res, ex) ->
                        Problems.reject(res, 401, "AUTHENTICATION_REQUIRED"))
                        .accessDeniedHandler((req, res, ex) -> Problems.reject(res, 403, "ACCESS_DENIED")))
                .build();
    }
}
