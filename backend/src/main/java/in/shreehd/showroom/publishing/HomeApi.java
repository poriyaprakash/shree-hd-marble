package in.shreehd.showroom.publishing;

import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.web.bind.annotation.*;

@RestController
class HomeApi {
    record Home(String heading, String description) {}
    private final JdbcClient sql;

    HomeApi(JdbcClient sql) {
        this.sql = sql;
    }

    @GetMapping("/api/v1/public/home")
    Home home() {
        return sql.sql("select heading, description from showroom_content where slug='home' and published")
                .query(Home.class).single();
    }
}
