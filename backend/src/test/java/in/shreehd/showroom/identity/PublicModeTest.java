package in.shreehd.showroom.identity;

import java.net.URI;
import java.net.http.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import static org.junit.jupiter.api.Assertions.assertEquals;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {
    "spring.datasource.url=jdbc:postgresql://127.0.0.1:${DB_PORT}/shree_hd_marble_test",
    "showroom.mode=PUBLIC"
})
@EnabledIfEnvironmentVariable(named="SHOWROOM_TEST_DB", matches="enabled")
class PublicModeTest {
    @Value("${local.server.port}") int port;

    private int status(String path) throws Exception {
        var request = HttpRequest.newBuilder(URI.create("http://127.0.0.1:" + port + "/api/v1/" + path)).build();
        try (var client = HttpClient.newHttpClient()) {
            return client.send(request, HttpResponse.BodyHandlers.discarding()).statusCode();
        }
    }

    @Test void onlyPublishedHomeBecomesPublic() throws Exception {
        assertEquals(200, status("public/home"));
        assertEquals(401, status("auth/me"));
        assertEquals(401, status("admin/users"));
    }
}
