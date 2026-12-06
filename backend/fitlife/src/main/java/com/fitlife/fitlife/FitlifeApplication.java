
package com.fitlife.fitlife;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class FitlifeApplication {

    public static void main(String[] args) {
        SpringApplication.run(FitlifeApplication.class, args);
    }
}
