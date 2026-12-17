package in.shreehd.showroom.identity;

import com.eatthepath.otp.TimeBasedOneTimePasswordGenerator;
import java.net.*;
import java.net.http.*;
import java.sql.DriverManager;
import java.time.Instant;
import java.util.*;
import javax.crypto.spec.SecretKeySpec;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;
import org.springframework.beans.factory.annotation.*;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.datasource.SingleConnectionDataSource;
import org.springframework.security.crypto.password.PasswordEncoder;
import tools.jackson.databind.ObjectMapper;
import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {
    "spring.datasource.url=jdbc:postgresql://127.0.0.1:${DB_PORT}/shree_hd_marble_test",
    "showroom.mode=PRIVATE", "showroom.login-limit=4", "showroom.staff-session-limit=1"
})
@EnabledIfEnvironmentVariable(named="SHOWROOM_TEST_DB", matches="enabled")
class SessionIntegrationTest {
    @Value("${local.server.port}") int port;
    @Value("${spring.datasource.url}") String url;
    @Autowired PasswordEncoder passwords;
    @Autowired SecondFactor factor;
    private final HttpClient client = HttpClient.newHttpClient();
    private String cookie = "";

    private HttpResponse<String> call(String path, String data, String csrf) throws Exception {
        var builder = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/api/v1/" + path));
        if (!cookie.isEmpty()) builder.header("Cookie", cookie);
        if (csrf != null) builder.header("X-CSRF-TOKEN", csrf);
        if (data != null) builder.header("Content-Type","application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(data));
        var result = client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
        result.headers().firstValue("set-cookie").ifPresent(value -> {
            assertTrue(value.contains("HttpOnly"));
            assertTrue(value.contains("SameSite=Lax"));
            cookie = value.split(";")[0];
        });
        return result;
    }

    private String token() throws Exception {
        var response = call("auth/csrf", null, null);
        assertEquals(200, response.statusCode());
        return new ObjectMapper().readTree(response.body()).get("token").asString();
    }

    private void exerciseCatalogue() throws Exception {
        String slug="stone-"+UUID.randomUUID();
        String code=slug.substring(6,22);
        assertEquals(204,call("admin/categories","slug="+slug+"&name="+slug+
                "&description=Sample&image=white&position=1&published=true&version=-1",token()).statusCode());
        String product="slug="+slug+"&code="+code+"&name="+slug+"&category="+slug+
                "&description=Example&image=ivory&origin=&pattern=Veined&care=&colour=White&availability=Available&finish=Honed&application=Flooring";
        assertEquals(204,call("admin/products",product+"&version=-1",token()).statusCode());
        assertEquals(404,call("public/products/"+slug,null,null).statusCode());
        assertEquals(204,call("admin/products",product+"&version=0&published=true",token()).statusCode());
        assertEquals(409,call("admin/products",product+"&version=0",token()).statusCode());
        assertTrue(call("public/products?q="+code+"&finish=Honed",null,null).body().contains(slug));
        assertFalse(call("public/products?q="+code+"&finish=Flamed",null,null).body().contains(slug));
        assertEquals(200,call("admin/products",null,null).statusCode());
        assertEquals(200,call("admin/categories",null,null).statusCode());
        String lot="code="+code+"&reason=Review";
        assertEquals(204,call("admin/inventory",lot+"&product="+slug+
                "&version=-1&kind=RECEIVE&amount=5&location=Test&finish=Honed&unit=slab&arrival=2026-01-01",token()).statusCode());
        assertEquals(204,call("admin/inventory",lot+"&version=1&kind=RESERVE&amount=4",token()).statusCode());
        assertEquals(409,call("admin/inventory",lot+"&version=1&kind=SOLD&amount=1",token()).statusCode());
        assertEquals(409,call("admin/inventory",lot+"&version=2&kind=SOLD&amount=2",token()).statusCode());
        assertEquals(204,call("admin/inventory",lot+"&version=2&kind=SOLD&amount=1",token()).statusCode());
        assertEquals(200,call("admin/inventory",null,null).statusCode());
        String detail=call("public/products/"+slug,null,null).body();
        assertTrue(detail.contains(slug));
        assertFalse(detail.contains("quantity")||detail.contains("reserved"));
        assertEquals(204,call("customer/shortlist","slug="+slug+"&notes=personal-only&quantity=4",token()).statusCode());
        assertTrue(call("customer/shortlist",null,null).body().contains("personal-only"));
        String request = "kind=Shortlist&requestId="+UUID.randomUUID()+"&phone=0000000000&contact=Test&city=Surat"
                +"&state=Gujarat&business=&customerType=Test&preferred=Email&message=Selection&consent=true";
        var response = call("customer/inquiries",request,token());
        assertEquals(200,response.statusCode());
        assertEquals(response.body(),call("customer/inquiries",request,token()).body());
        String number = new ObjectMapper().readTree(response.body()).get("reference").asString().substring(3);
        String inbox=call("admin/inquiries",null,null).body();
        assertTrue(inbox.contains(slug));
        assertFalse(inbox.contains("personal-only"));
        String update="number="+number+"&version=0&note=private-history&priority=High&status=";
        assertEquals(409,call("admin/inquiries",update+"Completed",token()).statusCode());
        assertEquals(204,call("admin/inquiries",update+"Contacted",token()).statusCode());
        String own=call("customer/inquiries",null,null).body();
        assertTrue(own.contains("Contacted"));
        assertFalse(own.contains("private-history"));
    }

    private String mailToken(String email,String purpose) throws Exception {
        try(var messages = java.nio.file.Files.list(java.nio.file.Path.of(System.getenv("SHOWROOM_MAIL_DIR")))){
            for(var file:messages.toList()){
                var text=java.nio.file.Files.readString(file);
                if(text.contains("To: "+email+"\n") && text.contains("#"+purpose+"/")) {
                    return text.strip().substring(text.strip().length()-64);
                }
            }
        }
        throw new AssertionError("Missing local message");
    }

    @Test void anonymousAndForgeryAreBlocked() throws Exception {
        assertEquals(401,call("public/home",null,null).statusCode());
        assertEquals(401,call("public/images/ivory",null,null).statusCode());
        assertEquals(401,call("public/products",null,null).statusCode());
        assertEquals(401,call("auth/me",null,null).statusCode());
        assertEquals(403,call("auth/login","username=test",null).statusCode());
        assertEquals(403,call("auth/logout","","bad").statusCode());
    }

    @Test void throttleRejectsRepeatedFailures() throws Exception {
        String csrf = token();
        var credentials = "username=" + UUID.randomUUID() + "&password=wrong";
        for (int i = 0; i < 4; i++) assertEquals(401,call("auth/login",credentials,csrf).statusCode());
        assertEquals(429,call("auth/login",credentials,csrf).statusCode());
    }

    @org.junit.jupiter.params.ParameterizedTest
    @org.junit.jupiter.params.provider.ValueSource(strings={"SALES_MANAGER","SUPER_ADMIN"})
    @EnabledIfEnvironmentVariable(named="SHOWROOM_BROWSER_TEST", matches="enabled")
    void completeBrowserSignInWithRecoveryCode(String role) throws Exception {
        assertTrue(url.endsWith("/shree_hd_marble_test"));
        UUID id = UUID.randomUUID();
        String email = id + "@example.invalid";
        String password = UUID.randomUUID().toString();
        String recovery = HexFormat.of().formatHex(factor.generate(16));
        try (var db = DriverManager.getConnection(url, "marble_owner", System.getenv("MIGRATION_PASSWORD"))) {
            var sql = JdbcClient.create(new SingleConnectionDataSource(db,true));
            sql.sql("insert into users(id,email,password_hash,totp_secret) values(?,?,?,?)")
                    .params(id, email, passwords.encode(password), factor.encrypt(id, factor.generate(20))).update();
            sql.sql("insert into user_roles(user_id,role) values(?,?)").params(id,role).update();
            sql.sql("insert into recovery_codes(user_id,code_hash) values (?,?)")
                    .params(id, SecondFactor.hashCodeValue(recovery)).update();

            var browser = new ProcessBuilder("node", "tests/staff.mjs");
            browser.directory(new java.io.File("../frontend"));
            browser.redirectOutput(ProcessBuilder.Redirect.DISCARD);
            browser.redirectError(new java.io.File("target/staff-browser.log"));
            browser.environment().keySet().removeIf(name -> name.startsWith("DB_")
                    || name.startsWith("PG") || name.equals("MIGRATION_PASSWORD") || name.equals("MFA_KEY"));
            browser.environment().put("TEST_ROLE",role);
            browser.environment().put("BACKEND_PORT", Integer.toString(port));
            var process = browser.start();
            try (var input = process.getOutputStream()) {
                input.write(String.join("\n", email, password, recovery).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            }
            if (!process.waitFor(90, java.util.concurrent.TimeUnit.SECONDS)) {
                process.descendants().forEach(ProcessHandle::destroy);
                process.destroy();
                fail("Browser timed out. See target/staff-browser.log");
            }
            assertEquals(0, process.exitValue());
            assertEquals(0, sql.sql("select count(*) from recovery_codes where user_id=?")
                    .param(id).query(Integer.class).single());
        }
    }

    @Test void finalAdministratorAndRoleSeparationAreEnforced() throws Exception {
        assertTrue(url.endsWith("/shree_hd_marble_test"));
        try (var db = DriverManager.getConnection(url, "marble_owner", System.getenv("MIGRATION_PASSWORD"))) {
            db.setAutoCommit(false);
            try {
                var sql = JdbcClient.create(new SingleConnectionDataSource(db,true));
                UUID id = UUID.randomUUID();
                sql.sql("insert into users(id,email,password_hash,totp_secret) values(?,?,?,?)")
                        .params(id,id+"@example.invalid","unused",factor.encrypt(id,factor.generate(20))).update();
                sql.sql("insert into user_roles values(?,'SUPER_ADMIN')").param(id).update();
                sql.sql("delete from user_roles where role='SUPER_ADMIN' and user_id<>?").param(id).update();
                for (String statement : List.of(
                        "delete from user_roles where user_id=?",
                        "update users set enabled=false where id=?",
                        "insert into user_roles values(?,'CUSTOMER')")) {
                    var point = db.setSavepoint();
                    try (var query = db.prepareStatement(statement)) {
                        query.setObject(1,id);
                        var error = assertThrows(java.sql.SQLException.class, query::executeUpdate);
                        assertEquals("23514",error.getSQLState());
                    }
                    db.rollback(point);
                }
            } finally {
                db.rollback();
            }
        }
    }

    @Test void inventoryAccessIsScopedAndRevocable() throws Exception {
        assertTrue(url.endsWith("/shree_hd_marble_test"));
        try (var db = DriverManager.getConnection(url, "marble_owner", System.getenv("MIGRATION_PASSWORD"))) {
            var sql = JdbcClient.create(new SingleConnectionDataSource(db,true));
            UUID id = UUID.randomUUID();
            String email = id + "@example.invalid";
            String password = UUID.randomUUID().toString();
            sql.sql("insert into users(id,email,password_hash,totp_secret) values(?,?,?,?)")
                    .params(id, email, passwords.encode(password), factor.encrypt(id, factor.generate(20))).update();
            sql.sql("insert into user_roles values(?,'INVENTORY_MANAGER')").param(id).update();
            String first = "";
            for (int i=0; i<2; i++) {
                cookie = "";
                String code = HexFormat.of().formatHex(factor.generate(16));
                sql.sql("insert into recovery_codes values(?,?)").params(id,SecondFactor.hashCodeValue(code)).update();
                assertEquals(204,call("auth/login","username="+email+"&password="+password,token()).statusCode());
                assertEquals(204,call("auth/mfa","code="+code,token()).statusCode());
                if (i==0) first=cookie;
            }
            String second = cookie;
            cookie=first;
            assertEquals(401,call("auth/me",null,null).statusCode());
            cookie=second;
            String identity=call("auth/me",null,null).body();
            assertTrue(identity.contains("inventory:update"));
            assertFalse(identity.contains("supplier:read"));
            assertEquals(403,call("admin/security/events",null,null).statusCode());
            sql.sql("delete from user_roles where user_id=?").param(id).update();
            assertEquals(401,call("auth/me",null,null).statusCode());
        }
    }

    @Test void staffCannotSkipMfaOrReuseOtpOrLoggedOutCookie() throws Exception {
        assertTrue(url.endsWith("/shree_hd_marble_test"));
        try (var db = DriverManager.getConnection(url, "marble_owner", System.getenv("MIGRATION_PASSWORD"))) {
            var sql = JdbcClient.create(new SingleConnectionDataSource(db,true));
            UUID id = UUID.randomUUID();
            String email = id + "@example.invalid";
            String password = UUID.randomUUID().toString();
            byte[] secret = factor.generate(20);
            sql.sql("insert into users(id,email,password_hash,totp_secret) values(?,?,?,?)")
                    .params(id, email, passwords.encode(password), factor.encrypt(id, secret)).update();
            sql.sql("insert into user_roles(user_id,role) values(?,'SUPER_ADMIN')").param(id).update();

            String login = "username=" + email + "&password=" + password;
            String csrf = token();
            String original = cookie;
            assertEquals(204,call("auth/login",login,csrf).statusCode());
            assertFalse(original.equals(cookie));
            assertEquals(403,call("public/home",null,null).statusCode());
            assertTrue(call("auth/me",null,null).body().contains("\"pending\":true"));
            var generator = new TimeBasedOneTimePasswordGenerator();
            String code = generator.generateOneTimePasswordString(new SecretKeySpec(secret, generator.getAlgorithm()),Instant.now());
            assertEquals(204,call("auth/mfa","code="+code,token()).statusCode());
            assertEquals(200,call("public/home",null,null).statusCode());
            assertEquals(403,call("admin/users",null,null).statusCode());
            assertEquals(200,call("admin/security/events",null,null).statusCode());
            exerciseCatalogue();
            String customer = UUID.randomUUID()+"@example.invalid";
            assertEquals(202,call("admin/invitations","email="+customer,token()).statusCode());
            String signedIn = cookie;
            assertEquals(204,call("auth/logout","",token()).statusCode());
            cookie = signedIn;
            assertEquals(401,call("public/home",null,null).statusCode());
            assertEquals(204,call("auth/login",login,token()).statusCode());
            assertEquals(401,call("auth/mfa","code="+code,token()).statusCode());
            cookie="";
            String pass = UUID.randomUUID().toString();
            String link = "purpose=invite&password="+pass+"&token="+mailToken(customer, "invite");
            assertEquals(204,call("auth/complete",link,token()).statusCode());
            assertEquals(410,call("auth/complete",link,token()).statusCode());
            assertEquals(204,call("auth/login","username="+customer+"&password="+pass,token()).statusCode());
            assertEquals(403,call("admin/invitations","email="+customer,token()).statusCode());
            assertEquals(403,call("admin/inquiries",null,null).statusCode());
            assertEquals("[]",call("customer/inquiries",null,null).body());
            assertEquals("[]",call("customer/shortlist",null,null).body());
            String previous = cookie;
            cookie="";
            assertEquals(202,call("auth/forgot-password","email="+customer,token()).statusCode());
            String reset = "purpose=reset&password="+UUID.randomUUID()+"&token="+mailToken(customer,"reset");
            assertEquals(204,call("auth/complete",reset,token()).statusCode());
            assertEquals(410,call("auth/complete",reset,token()).statusCode());
            cookie=previous;
            assertEquals(401,call("auth/me",null,null).statusCode());
        }
    }
}
