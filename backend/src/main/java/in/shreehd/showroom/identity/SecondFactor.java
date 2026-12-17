package in.shreehd.showroom.identity;

import com.eatthepath.otp.TimeBasedOneTimePasswordGenerator;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.time.Instant;
import java.util.*;
import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
class SecondFactor {
    private final JdbcClient sql;
    private final SecretKeySpec key;
    private final SecureRandom random = new SecureRandom();
    private final TimeBasedOneTimePasswordGenerator generator = new TimeBasedOneTimePasswordGenerator();

    SecondFactor(JdbcClient sql, @Value("${showroom.mfa-key}") String encoded) {
        this.sql = sql;
        byte[] raw = Base64.getDecoder().decode(encoded);
        if (raw.length != 32) throw new IllegalArgumentException("Expected a 256-bit MFA key");
        key = new SecretKeySpec(raw, "AES");
    }

    byte[] generate(int size) {
        var bytes = new byte[size];
        random.nextBytes(bytes);
        return bytes;
    }

    byte[] encrypt(UUID id, byte[] secret) throws GeneralSecurityException {
        byte[] nonce = generate(12);
        var cipher = cipher(Cipher.ENCRYPT_MODE, id, nonce);
        return java.nio.ByteBuffer.allocate(12 + secret.length + 16)
                .put(nonce).put(cipher.doFinal(secret)).array();
    }

    private Cipher cipher(int mode, UUID id, byte[] nonce) throws GeneralSecurityException {
        var cipher = Cipher.getInstance("AES/GCM/NoPadding");
        cipher.init(mode, key, new GCMParameterSpec(128, nonce));
        cipher.updateAAD(id.toString().getBytes(StandardCharsets.US_ASCII));
        return cipher;
    }

    long matchingStep(byte[] secret, String code, Instant now) throws InvalidKeyException {
        if (!code.matches("[0-9]{6}")) return -1;
        var otpKey = new SecretKeySpec(secret, generator.getAlgorithm());
        for (int shift : new int[]{0, -30, 30}) {
            var instant = now.plusSeconds(shift);
            if (generator.validateOneTimePassword(otpKey, instant, code)) {
                return instant.getEpochSecond() / 30;
            }
        }
        return -1;
    }

    static byte[] hashCodeValue(String code) throws NoSuchAlgorithmException {
        return MessageDigest.getInstance("SHA-256").digest(code.getBytes(StandardCharsets.UTF_8));
    }

    @Transactional
    public boolean consume(Accounts.Account user, String code) throws GeneralSecurityException {
        if (!user.enabled() || user.secret() == null || user.roles().isEmpty()
                || user.roles().contains("CUSTOMER")) return false;
        if (code.matches("[a-f0-9]{32}")) {
            return sql.sql("delete from recovery_codes where user_id=? and code_hash=?")
                    .params(user.id(), hashCodeValue(code)).update() == 1;
        }
        var ciphertext = user.secret();
        var cipher = cipher(Cipher.DECRYPT_MODE, user.id(), Arrays.copyOf(ciphertext, 12));
        var secret = cipher.doFinal(ciphertext, 12, ciphertext.length - 12);
        long step = matchingStep(secret, code, Instant.now());
        return step >= 0 && sql.sql("""
            update users set last_step=?,version=version+1
            where id=? and enabled and last_step < ?
            """).params(step, user.id(), step).update() == 1;
    }
}
