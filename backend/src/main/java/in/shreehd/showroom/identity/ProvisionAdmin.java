package in.shreehd.showroom.identity;

import java.io.Console;
import java.sql.*;
import java.time.Instant;
import java.util.*;
import org.apache.commons.codec.binary.Base32;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.datasource.SingleConnectionDataSource;

/** Offline, interactive, local-only entry point. No web listener or HTTP provisioning route. */
public final class ProvisionAdmin {
    private ProvisionAdmin() {}

    public static void run() throws Exception {
        Console console = System.console();
        if (console == null || !"local".equals(System.getenv("SPRING_PROFILES_ACTIVE"))) {
            throw new IllegalStateException("Use an interactive terminal with the local profile.");
        }
        int port = Integer.parseInt(System.getenv("DB_PORT"));
        try (Connection connection = DriverManager.getConnection(
                "jdbc:postgresql://127.0.0.1:" + port + "/shree_hd_marble",
                "marble_owner", System.getenv("MIGRATION_PASSWORD"))) {
            connection.setAutoCommit(false);
            var sql = JdbcClient.create(new SingleConnectionDataSource(connection, true));
            sql.sql("select pg_advisory_xact_lock(7125588)").query(rs -> { rs.next(); });
            if (sql.sql("select exists(select 1 from user_roles where role='SUPER_ADMIN')")
                    .query(Boolean.class).single()) {
                console.printf("An administrator already exists.%n");
                return;
            }
            String email = Accounts.normalize(console.readLine("Administrator email: "));
            if (email.length() > 254 || !email.matches("[^\\s@]+@[^\\s@]+\\.[^\\s@]+")) {
                throw new IllegalArgumentException("Invalid email address.");
            }
            char[] password = console.readPassword("Unique passphrase (16–256 characters): ");
            String hash;
            try {
                if (!strong(String.valueOf(password), email)) {
                    throw new IllegalArgumentException("Choose a longer, less predictable passphrase.");
                }
                hash = new Security().passwords().encode(java.nio.CharBuffer.wrap(password));
            } finally {
                Arrays.fill(password, '\0');
            }

            var factor = new SecondFactor(sql, System.getenv("MFA_KEY"));
            var id = UUID.randomUUID();
            var secret = factor.generate(20);
            console.printf("Add this private setup key to your authenticator (TOTP, SHA1, 6 digits, 30s)%n%s%n",
                    new Base32().encodeToString(secret));
            long step = factor.matchingStep(secret, console.readLine("Current authenticator code: "), Instant.now());
            if (step < 0) throw new IllegalArgumentException("Code rejected. No account created.");

            sql.sql("insert into users(id,email,password_hash,totp_secret,last_step) values(?,?,?,?,?)")
                    .params(id, email, hash, factor.encrypt(id, secret), step).update();
            sql.sql("insert into user_roles(user_id,role) values(?,'SUPER_ADMIN')").param(id).update();
            sql.sql("insert into security_events(user_id,event) values(?,'SUPER_ADMIN_PROVISIONED')")
                    .param(id).update();
            List<String> codes = new ArrayList<>();
            for (int i = 0; i < 8; i++) {
                String code = HexFormat.of().formatHex(factor.generate(16));
                sql.sql("insert into recovery_codes(user_id,code_hash) values(?,?)")
                        .params(id, SecondFactor.hashCodeValue(code)).update();
                codes.add(code);
            }
            connection.commit();
            console.printf("Save these single-use recovery codes securely. They will only be shown once.%n");
            codes.forEach(code -> console.printf("%s%n", code));
        }
    }

    static boolean strong(String input, String email) {
        String lower = input.toLowerCase(Locale.ROOT);
        return input.codePointCount(0, input.length()) >= 16 && input.length() <= 256
                && lower.codePoints().distinct().count() >= 8 && !lower.contains(email)
                && !lower.matches(".*(password|qwerty|123456|letmein|shreehdmarble|administrator).*")
                && !lower.matches("(.{1,16})\\1+");
    }
}
