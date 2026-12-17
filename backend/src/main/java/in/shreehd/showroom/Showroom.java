package in.shreehd.showroom;

import in.shreehd.showroom.identity.ProvisionAdmin;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class Showroom {
    public static void main(String[] args) throws Exception {
        if (args.length == 1 && args[0].equals("provision-admin")) {
            ProvisionAdmin.run();
            return;
        }
        SpringApplication.run(Showroom.class, args);
    }
}
