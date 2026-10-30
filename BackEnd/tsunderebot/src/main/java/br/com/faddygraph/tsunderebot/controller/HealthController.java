package br.com.faddygraph.tsunderebot.controller;

import br.com.faddygraph.tsunderebot.service.GeminiService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    private final GeminiService geminiService;

    public HealthController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    // Health check básico do Spring Boot (rápido e leve)
    @GetMapping
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("OK - ByTsun Backend está operacional!");
    }

    // Health check específico da IA (Testa a conexão com o Gemini)
    @GetMapping("/ai")
    public ResponseEntity<String> checkAiHealth() {
        // Gera uma sessão temporária apenas para não misturar com os utilizadores reais
        String healthSessionId = "health-check-" + UUID.randomUUID().toString();

        try {
            // Faz uma chamada de teste à IA utilizando a sessão isolada
            String resposta = geminiService.conversar(healthSessionId, "status check");

            // Limpa imediatamente o histórico deste teste para libertar memória
            geminiService.limparHistorico(healthSessionId);

            if (resposta != null && !resposta.isBlank()) {
                return ResponseEntity.ok("OK - IA (Gemini) está online e a responder!");
            } else {
                return ResponseEntity.status(503).body("AVISO - A IA respondeu com conteúdo vazio.");
            }
        } catch (Exception e) {
            geminiService.limparHistorico(healthSessionId);
            return ResponseEntity.status(503).body("ERRO - Falha na comunicação com a API do Gemini: " + e.getMessage());
        }
    }
}