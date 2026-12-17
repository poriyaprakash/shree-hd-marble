package in.shreehd.showroom.identity;

import static org.junit.jupiter.api.Assertions.*;
import java.security.GeneralSecurityException;
import java.time.Instant;
import java.util.*;
import org.junit.jupiter.api.Test;

class IdentityTest {
    @Test void passwordLimits() {
        var email = "review@example.org";
        assertFalse(ProvisionAdmin.strong("short", email));
        assertFalse(ProvisionAdmin.strong("password1234567890!", email));
        assertFalse(ProvisionAdmin.strong("abcd1234".repeat(4), email));
        assertTrue(ProvisionAdmin.strong("granite-and-ivory-08".repeat(4), email));
    }

    @Test void passwordsAreSaltedAndNotTruncated() {
        var encoder = new Security().passwords();
        var input = "a".repeat(90) + "b";
        var hash = encoder.encode(input);
        assertNotEquals(hash, encoder.encode(input));
        assertTrue(encoder.matches(input, hash));
        assertFalse(encoder.matches(input + "c", hash));
    }

    @Test void totpMatchesRfc6238AndExpires() throws GeneralSecurityException {
        var factor = new SecondFactor(null, Base64.getEncoder().encodeToString(new byte[32]));
        byte[] secret = "12345678901234567890".getBytes(java.nio.charset.StandardCharsets.US_ASCII);
        assertEquals(1, factor.matchingStep(secret, "287082", Instant.ofEpochSecond(59)));
        assertEquals(-1, factor.matchingStep(secret, "287082", Instant.ofEpochSecond(120)));
        assertEquals(-1, factor.matchingStep(secret, "xyz", Instant.now()));
        var id = UUID.randomUUID();
        assertFalse(Arrays.equals(factor.encrypt(id, secret), factor.encrypt(id, secret)));
    }
}
