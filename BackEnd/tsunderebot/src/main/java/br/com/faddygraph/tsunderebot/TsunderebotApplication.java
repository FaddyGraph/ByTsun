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

@SpringBootApplication
@ConfigurationPropertiesScan

public class TsunderebotApplication {
	public static void main(String[] args) {
		SpringApplication.run(TsunderebotApplication.class, args);
	}

}

/*@SpringBootApplication
@ConfigurationPropertiesScan
public class TsunderebotApplication implements CommandLineRunner {

	@Autowired
	private GeminiApiClient geminiApiClient;

	public static void main(String[] args) {
		SpringApplication.run(TsunderebotApplication.class, args);
	}

	// roda sozinho quando a aplicação liga
	@Override
	public void run(String... args) {
		System.out.println("Iniciando o Spike de Conexão com o Gemini...");

		var part = new PartRequest("Aja como uma Tsundere: Diga 'Olá, eu sou a TsundereBot e nosso teste funcionou!' de forma bem grosseira.");
		var content = new ContentRequest(List.of(part));
		var request = new GeminiRequest(List.of(content));

		// Dispara a requisição
		String resposta = geminiApiClient.enviarPrompt(request);

		// Imprimimos o resultado no console
		System.out.println("\n--- RESPOSTA DA GEMINI ---");
		System.out.println(resposta);
		System.out.println("--------------------------\n");
	}
}*/
