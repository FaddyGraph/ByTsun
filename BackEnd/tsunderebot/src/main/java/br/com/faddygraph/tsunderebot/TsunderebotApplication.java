/*package br.com.faddygraph.tsunderebot;

import br.com.faddygraph.tsunderebot.client.GeminiApiClient;
import br.com.faddygraph.tsunderebot.dto.ContentRequest;
import br.com.faddygraph.tsunderebot.dto.GeminiRequest;
import br.com.faddygraph.tsunderebot.dto.PartRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

import java.util.List;*/

// FLÁVIO DEI UMA MUDADA AQUI PARA A VERSÃO SIMPLES, DPS VOCÊ VOLTA DNV SE PRECISAR
package br.com.faddygraph.tsunderebot;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@ConfigurationPropertiesScan
@EnableScheduling
public class TsunderebotApplication {

	public static void main(String[] args) {
		SpringApplication.run(TsunderebotApplication.class, args);
	}

}