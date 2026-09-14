package br.com.faddygraph.tsunderebot.client;

import br.com.faddygraph.tsunderebot.config.GeminiProperties;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class GeminiApiClient {

    private final RestClient restClient;
    private final GeminiProperties properties;

    public GeminiApiClient(GeminiProperties properties) {
        this.properties = properties;

        this.restClient = RestClient.builder()
                .baseUrl(properties.apiUrl())
                .build();
    }
    public String enviarPrompt(br.com.faddygraph.tsunderebot.dto.GeminiRequest request) {
        return this.restClient.post()
                .header("x-goog-api-key", properties.apiKey() )
                .body(request)
                .retrieve()
                .body(String.class);
    }
}