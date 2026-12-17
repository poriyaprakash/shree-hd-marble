package in.shreehd.showroom.identity;

import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.UUID;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.ErrorResponse;
import org.springframework.security.access.AccessDeniedException;

@RestControllerAdvice
class Problems {
    record Failure(int status, String code, String correlationId) {}

    static void reject(HttpServletResponse response, int status, String code) throws IOException {
        response.setStatus(status);
        response.setContentType("application/json");
        response.setHeader("Cache-Control", "no-store");
        response.getWriter().write("""
                {"status":%d,"code":"%s","correlationId":"%s"}
                """.formatted(status, code, UUID.randomUUID()));
    }

    @ExceptionHandler(Exception.class)
    ResponseEntity<Failure> handle(Exception failure) {
        int status = failure instanceof org.springframework.dao.DataIntegrityViolationException ? 409
                : failure instanceof ErrorResponse error ? error.getStatusCode().value()
                : failure instanceof AccessDeniedException ? 403 : 500;
        String code = status == 403 ? "ACCESS_DENIED" : status < 500 ? "INVALID_REQUEST" : "SERVICE_ERROR";
        return ResponseEntity.status(status).cacheControl(CacheControl.noStore())
                .body(new Failure(status, code, UUID.randomUUID().toString()));
    }
}
