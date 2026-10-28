package br.com.faddygraph.tsunderebot.client;

import br.com.faddygraph.tsunderebot.config.GeminiProperties;
import br.com.faddygraph.tsunderebot.dto.GeminiRequest;
import br.com.faddygraph.tsunderebot.dto.GeminiResponse;
import br.com.faddygraph.tsunderebot.exception.GeminiApiException;
import br.com.faddygraph.tsunderebot.exception.GeminiAuthenticationException;
import br.com.faddygraph.tsunderebot.exception.GeminiTimeoutException;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.net.SocketTimeoutException;
import java.time.Duration;

@Service
public class GeminiApiClient {

    private final RestClient restClient;
    private final GeminiProperties properties;

    public GeminiApiClient(GeminiProperties properties) {
        this.properties = properties;

        SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout((int) Duration.ofSeconds(5).toMillis());
        requestFactory.setReadTimeout((int) Duration.ofSeconds(25).toMillis()); // Timeout rápido por tentativa

        this.restClient = RestClient.builder()
                .requestFactory(requestFactory)
                .baseUrl(properties.apiUrl())
                .build();
    }

    public GeminiResponse enviarPrompt(GeminiRequest request) {
        try {
            GeminiResponse response = this.restClient.post()
                    .contentType(MediaType.APPLICATION_JSON)
                    .accept(MediaType.APPLICATION_JSON)
                    .header("x-goog-api-key", properties.apiKey())
                    .body(request)
                    .retrieve()
                    .body(GeminiResponse.class);

            // Proteção contra o corte da versão gratuita que retorna corpo vazio
            if (response == null) {
                throw new GeminiTimeoutException("A API do Gemini retornou vazio (possível corte de tempo da versão gratuita).");
            }

            return response;

        } catch (HttpClientErrorException.Unauthorized | HttpClientErrorException.Forbidden e) {
            throw new GeminiAuthenticationException("Chave de API do Gemini inválida ou não autorizada.");

        } catch (HttpClientErrorException e) {
            String mensagemLimpa = switch (e.getStatusCode().value()) {
                case 429 -> "Limite de requisições excedido (Quota esgotada no plano gratuito do Gemini).";
                case 400 -> "Requisição inválida enviada para a API do Gemini.";
                default -> "Erro na requisição para a API do Gemini (Código: " + e.getStatusCode().value() + ").";
            };
            throw new GeminiApiException(mensagemLimpa, e.getStatusCode().value());

        } catch (HttpServerErrorException e) {
            String mensagemLimpa = switch (e.getStatusCode().value()) {
                case 503 -> "O modelo do Gemini está temporariamente sobrecarregado (Service Unavailable).";
                default -> "Erro no servidor da API do Gemini (Código: " + e.getStatusCode().value() + ").";
            };
            throw new GeminiApiException(mensagemLimpa, e.getStatusCode().value());

        } catch (ResourceAccessException e) {
            throw new GeminiTimeoutException("Tempo limite esgotado ao aguardar resposta da API do Gemini (Conexão).");

        } catch (RestClientException e) {
            // Captura o SocketTimeoutException quando ele ocorre durante a leitura do corpo da resposta
            if (e.getCause() instanceof SocketTimeoutException) {
                throw new GeminiTimeoutException("Tempo limite de leitura esgotado durante o processamento da resposta.");
            }
            throw new GeminiApiException("Erro de comunicação inesperado com a API do Gemini.", 500);
        }
    }
}