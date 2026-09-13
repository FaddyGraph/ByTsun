package br.com.faddygraph.tsunderebot;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class TsunderebotApplication {

	public static void main(String[] args) {
		SpringApplication.run(TsunderebotApplication.class, args);
	}

}
