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
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class GeminiService {

    private static final Logger log = LoggerFactory.getLogger(GeminiService.class);
    private static final int MAX_TENTATIVAS = 4;
    private static final int MAX_TURNOS = 5; // Mantendo a janela reduzida (2 ou 5)

    private final GeminiApiClient apiClient;
    private final SystemInstructionRequest systemInstruction;

    // Estrutura para guardar os dados de cada sessão independente
    private static class ChatSession {
        final List<ContentRequest> historico = new ArrayList<>();
        LocalDateTime ultimaInteracao = LocalDateTime.now();
    }

    // Troca da lista global para um mapa concorrente: sessionId -> histórico
    private final Map<String, ChatSession> sessoes = new ConcurrentHashMap<>();

    public GeminiService(
            GeminiApiClient apiClient,
            @Value("classpath:prompts/DIRETRIZES_PROMPT.md") Resource promptResource) throws Exception {
        this.apiClient = apiClient;
        String promptTexto = new String(promptResource.getContentAsByteArray(), StandardCharsets.UTF_8);
        this.systemInstruction = new SystemInstructionRequest(List.of(new PartRequest(promptTexto)));
    }

    // NOVO: Método de Sanitização
    private String sanitizarTexto(String entrada) {
        if (entrada == null) return "";
        // Remove caracteres de controle ASCII que não sejam \t (tab), \n (newline), ou \r (carriage return)
        // Isso protege contra quebras de JSON ou injeções invisíveis sem estragar o código do aluno
        return entrada.replaceAll("[\\x00-\\x08\\x0B\\x0C\\x0E-\\x1F]", "").trim();
    }

    // Método para truncar textos longos nos logs
    private String truncarTextoLog(String texto) {
        if (texto == null) return "null";
        int tamanhoMax = 50;
        return texto.length() > tamanhoMax ? texto.substring(0, tamanhoMax) + "..." : texto;
    }

    public String conversar(String sessionId, String mensagemUsuario) {
        String mensagemSanitizada = sanitizarTexto(mensagemUsuario);

        // Log seguro: ID da sessão e texto truncado
        if (mensagemSanitizada.isBlank()) {
            throw new IllegalArgumentException("O texto não pode ser vazio ou conter apenas caracteres inválidos.");
        }

        // Log seguro: ID da sessão e texto truncado
        log.info("Sessão [{}]: Processando nova mensagem do usuário (Tamanho: {} chars) -> '{}'",
                sessionId, mensagemSanitizada.length(), truncarTextoLog(mensagemSanitizada));

        // Recupera a sessão existente ou cria uma nova se não existir
        ChatSession sessao = sessoes.computeIfAbsent(sessionId, k -> new ChatSession());
        sessao.ultimaInteracao = LocalDateTime.now(); // Renova o tempo de vida
        List<ContentRequest> historicoSessao = sessao.historico;

        historicoSessao.add(new ContentRequest("user", List.of(new PartRequest(mensagemSanitizada))));

        limparHistoricoExcedente(historicoSessao);

        var request = new GeminiRequest(systemInstruction, new ArrayList<>(historicoSessao));
        GeminiResponse response = null;

        for (int tentativa = 1; tentativa <= MAX_TENTATIVAS; tentativa++) {
            try {
                log.info("Tentativa {} de {} para a Sessão [{}].", tentativa, MAX_TENTATIVAS, sessionId);
                response = apiClient.enviarPrompt(request);

                if (response != null && response.candidates() != null && !response.candidates().isEmpty()) {
                    var candidate = response.candidates().get(0);
                    if (candidate.content() != null && candidate.content().parts() != null && !candidate.content().parts().isEmpty()) {
                        log.info("Sucesso obtido na tentativa {}", tentativa);
                        break;
                    }
                }

                throw new GeminiInvalidResponseException("A API do Gemini retornou uma resposta sem conteúdo válido.");

            } catch (GeminiAuthenticationException e) {
                log.error("Erro de autenticação detetado na Sessão [{}]. Abortando retries.", sessionId); // LOG ATUALIZADO COM ID
                removerUltimaMensagemUsuario(historicoSessao);
                throw e;
            } catch (GeminiException e) {
                log.warn("Falha na tentativa {} ({}) para a Sessão [{}]. Motivo: {}", tentativa, e.getClass().getSimpleName(), sessionId, e.getMessage());

                if (tentativa == MAX_TENTATIVAS) {
                    log.error("Todas as {} tentativas esgotadas para a Sessão [{}]. Desistindo.", MAX_TENTATIVAS, sessionId);
                    removerUltimaMensagemUsuario(historicoSessao);
                    throw e;
                }

                long tempoEsperaMs = (long) Math.pow(2, tentativa) * 1000L;
                try {
                    Thread.sleep(tempoEsperaMs);
                } catch (InterruptedException ie) {
                    Thread.currentThread().interrupt();
                }
            }
        }

        String respostaBot = response.candidates().get(0).content().parts().get(0).text();
        historicoSessao.add(new ContentRequest("model", List.of(new PartRequest(respostaBot))));

        return respostaBot;
    }

    // Os métodos auxiliares recebem o histórico da sessão específica
    private void limparHistoricoExcedente(List<ContentRequest> historicoSessao) {
        int maxMensagens = MAX_TURNOS * 2;
        while (historicoSessao.size() > maxMensagens) {
            historicoSessao.remove(0);
        }
    }

    private void removerUltimaMensagemUsuario(List<ContentRequest> historicoSessao) {
        if (!historicoSessao.isEmpty() && "user".equals(historicoSessao.get(historicoSessao.size() - 1).role())) {
            historicoSessao.remove(historicoSessao.size() - 1);
        }
    }

    public void limparHistorico(String sessionId) {
        sessoes.remove(sessionId);
        log.info("Sessão [{}] limpa e encerrada pelo utilizador.", sessionId);
    }

    // Varredura para expirar sessões inativas (Requisito para evitar vazamento de memória)
    @Scheduled(fixedRate = 900000) // Roda a cada 15 minutos
    public void limparSessoesInativas() {
        LocalDateTime limiteInatividade = LocalDateTime.now().minusMinutes(60);
        sessoes.entrySet().removeIf(entry -> {
            boolean expirada = entry.getValue().ultimaInteracao.isBefore(limiteInatividade);
            if (expirada) {
                log.info("Sessão [{}] expirada por inatividade e removida da memória.", entry.getKey());
            }
            return expirada;
        });
    }
}