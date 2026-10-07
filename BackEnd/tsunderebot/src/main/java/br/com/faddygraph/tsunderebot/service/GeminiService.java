package br.com.faddygraph.tsunderebot.service;

import br.com.faddygraph.tsunderebot.client.GeminiApiClient;
import br.com.faddygraph.tsunderebot.dto.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

@Service
public class GeminiService {

    private final GeminiApiClient apiClient;
    private final SystemInstructionRequest systemInstruction;
    private final List<ContentRequest> historico = new ArrayList<>();

    public GeminiService(
            GeminiApiClient apiClient,
            @Value("classpath:prompts/DIRETRIZES_PROMPT.md") Resource promptResource) throws Exception {

        this.apiClient = apiClient;

        // Lê as diretrizes uma única vez na inicialização
        String promptTexto = new String(promptResource.getContentAsByteArray(), StandardCharsets.UTF_8);
        this.systemInstruction = new SystemInstructionRequest(List.of(new PartRequest(promptTexto)));
    }

    public String conversar(String mensagemUsuario) {
        // Adiciona a mensagem do usuário ao histórico com role "user"
        historico.add(new ContentRequest("user", List.of(new PartRequest(mensagemUsuario))));

        // Monta a requisição com o systemInstruction fixo + histórico acumulado
        var request = new GeminiRequest(systemInstruction, new ArrayList<>(historico));

        // Envia para a API
        try {
            GeminiResponse response = apiClient.enviarPrompt(request);

            if (response != null && response.candidates() != null && !response.candidates().isEmpty()) {
                String respostaBot = response.candidates().get(0).content().parts().get(0).text();
                historico.add(new ContentRequest("model", List.of(new PartRequest(respostaBot))));
                return respostaBot;
            }

            return "A API do Gemini não retornou nenhum texto.";

        } catch (org.springframework.web.client.HttpStatusCodeException e) {
            // Captura erros HTTP (como 503, 429, 400, etc.) retornados pela Google
            return "O serviço do Gemini está temporariamente indisponível (Erro " + e.getStatusCode() + "). Tente novamente em instantes.";
        } catch (Exception e) {
            return "Ocorreu um erro ao processar a mensagem: " + e.getMessage();
        }
    }

    // Método utilitário caso queira reiniciar o chat
    public void limparHistorico() {
        this.historico.clear();
    }
}