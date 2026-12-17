package in.shreehd.showroom.identity;

import java.io.*;
import java.nio.file.*;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

interface AccountDelivery {
    void deliver(String email, String purpose, String token);
}

@Component
@Profile({"local","test"})
class LocalMailbox implements AccountDelivery {
    private final Path directory;
    private final int port;

    LocalMailbox(@Value("${SHOWROOM_MAIL_DIR}") String directory, @Value("${FRONTEND_PORT:3000}") int port) {
        this.directory = Path.of(directory);
        this.port = port;
    }

    @Override
    public void deliver(String email, String purpose, String token) {
        try {
            Files.createDirectories(directory);
            String link = "http://localhost:" + port + "/access#" + purpose + "/" + token;
            Files.writeString(directory.resolve(UUID.randomUUID() + ".txt"),
                    "Local test only. No email sent.\nTo: " + email + "\n" + link + "\n",
                    StandardOpenOption.CREATE_NEW);
        } catch (IOException failure) {
            throw new UncheckedIOException(failure);
        }
    }
}
