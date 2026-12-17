package in.shreehd.showroom.identity;

import java.time.Instant;
import java.util.List;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
class SecurityEvents {
    private final JdbcClient sql;

    SecurityEvents(JdbcClient sql) {
        this.sql = sql;
    }

    record Entry(String event, Instant occurredAt) {}

    @GetMapping("/api/v1/admin/security/events")
    @PreAuthorize("hasAuthority('audit:read')")
    public List<Entry> recent() {
        return sql.sql("select event, occurred_at from security_events order by occurred_at desc, id desc limit 25")
                .query((rs, index) -> new Entry(rs.getString(1), rs.getTimestamp(2).toInstant())).list();
    }
}
