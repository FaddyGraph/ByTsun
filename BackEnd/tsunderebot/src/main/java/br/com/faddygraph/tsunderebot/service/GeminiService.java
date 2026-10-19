package br.com.faddygraph.tsunderebot.service;

import br.com.faddygraph.tsunderebot.client.GeminiApiClient;
import br.com.faddygraph.tsunderebot.dto.*;
import br.com.faddygraph.tsunderebot.exception.GeminiAuthenticationException;
import br.com.faddygraph.tsunderebot.exception.GeminiException;
import br.com.faddygraph.tsunderebot.exception.GeminiInvalidResponseException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

@Service
public class GeminiService {

    private static final Logger log = LoggerFactory.getLogger(GeminiService.class);
    private static final int MAX_TENTATIVAS = 4;
    private static final int MAX_TURNOS = 5; // Limite máximo de turnos (3 a 5 turnos)

    private final GeminiApiClient apiClient;
    private final SystemInstructionRequest systemInstruction;
    private final List<ContentRequest> historico = new ArrayList<>();

    public GeminiService(
            GeminiApiClient apiClient,
            @Value("classpath:prompts/DIRETRIZES_PROMPT.md") Resource promptResource) throws Exception {

        this.apiClient = apiClient;
        String promptTexto = new String(promptResource.getContentAsByteArray(), StandardCharsets.UTF_8);
        this.systemInstruction = new SystemInstructionRequest(List.of(new PartRequest(promptTexto)));
    }

    public String conversar(String mensagemUsuario) {
        // Adiciona a mensagem do aluno ao histórico
        historico.add(new ContentRequest("user", List.of(new PartRequest(mensagemUsuario))));

        // Garante que a janela mantenha no máximo o número de turnos definidos (cada turno = user + model)
        limparHistoricoExcedente();

        var request = new GeminiRequest(systemInstruction, new ArrayList<>(historico));

        GeminiResponse response = null;

        for (int tentativa = 1; tentativa <= MAX_TENTATIVAS; tentativa++) {
            try {
                log.info("Tentativa {} de {} para enviar requisição ao Gemini...", tentativa, MAX_TENTATIVAS);
                response = apiClient.enviarPrompt(request);

                // Validação de resposta dentro do loop
                if (response != null && response.candidates() != null && !response.candidates().isEmpty()) {
                    var candidate = response.candidates().get(0);
                    if (candidate.content() != null && candidate.content().parts() != null && !candidate.content().parts().isEmpty()) {
                        log.info("Sucesso obtido na tentativa {}", tentativa);
                        break; // Sucesso, sai do loop
                    }
                }

                throw new GeminiInvalidResponseException("A API do Gemini retornou uma resposta sem conteúdo válido.");

            } catch (GeminiAuthenticationException e) {
                log.error("Erro de autenticação detetado. Abortando retries.");
                removerUltimaMensagemUsuario();
                throw e;
            } catch (GeminiException e) {
                log.warn("Falha na tentativa {} ({}). Motivo: {}", tentativa, e.getClass().getSimpleName(), e.getMessage());

                if (tentativa == MAX_TENTATIVAS) {
                    log.error("Todas as {} tentativas esgotadas. Desistindo.", MAX_TENTATIVAS);
                    removerUltimaMensagemUsuario();
                    throw e;
                }

                // Espera incremental entre as tentativas (1s, 2s, 3s)
                long tempoEsperaMs = tentativa * 1000L;
                try {
                    log.info("A aguardar {}ms antes da próxima tentativa...", tempoEsperaMs);
                    Thread.sleep(tempoEsperaMs);
                } catch (InterruptedException ie) {
                    Thread.currentThread().interrupt();
                }
            }
        }

        String respostaBot = response.candidates().get(0).content().parts().get(0).text();

        // Adiciona a resposta da Bytsun ao histórico
        historico.add(new ContentRequest("model", List.of(new PartRequest(respostaBot))));

        return respostaBot;
    }

    private void limparHistoricoExcedente() {
        // Cada turno completo possui 2 mensagens (1 do usuário + 1 do modelo)
        int maxMensagens = MAX_TURNOS * 2;
        while (historico.size() > maxMensagens) {
            historico.remove(0); // Remove a mais antiga para manter a alternância correta
        }
    }

    private void removerUltimaMensagemUsuario() {
        if (!historico.isEmpty() && "user".equals(historico.get(historico.size() - 1).role())) {
            historico.remove(historico.size() - 1);
        }
    }

    public void limparHistorico() {
        this.historico.clear();
    }
}