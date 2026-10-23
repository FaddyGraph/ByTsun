package br.com.faddygraph.tsunderebot.controller;

import br.com.faddygraph.tsunderebot.service.GeminiService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    private final GeminiService geminiService;

    public HealthController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    //Health check básico do Spring Boot (rápido e leve)
    @GetMapping
    public ResponseEntity<String> healthCheck() {
        return ResponseEntity.ok("OK - ByTsun Backend está operacional!");
    }

    // Health check específico da IA (Testa a conexão com o Gemini)
    @GetMapping("/ai")
    public ResponseEntity<String> checkAiHealth() {
        try {
            // Faz uma chamada de teste leve para o Gemini
            String resposta = geminiService.conversar("status check");
            if (resposta != null && !resposta.isBlank()) {
                return ResponseEntity.ok("OK - IA (Gemini) está online e a responder!");
            } else {
                return ResponseEntity.status(503).body("AVISO - A IA respondeu com conteúdo vazio.");
            }
        } catch (Exception e) {
            return ResponseEntity.status(503).body("ERRO - Falha na comunicação com a API do Gemini: " + e.getMessage());
        }
    }
}