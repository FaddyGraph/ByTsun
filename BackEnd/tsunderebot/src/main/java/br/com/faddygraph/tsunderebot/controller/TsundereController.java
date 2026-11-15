package br.com.faddygraph.tsunderebot.controller;

import br.com.faddygraph.tsunderebot.service.GeminiService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.UUID;

@RestController
@RequestMapping("/api/chat")
public class TsundereController {

    private final GeminiService geminiService;

    public TsundereController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    // Novos DTOs para o contrato
    public record ChatRequest(
            @NotBlank(message = "O texto da mensagem não pode ser vazio.")
            @Size(max = 4000, message = "O texto excede o limite máximo de 4000 caracteres.")
            String texto,
            String sessionId) {}

    public record ChatResponse(String resposta, String sessionId) {}

    @PostMapping
    public ChatResponse enviarMensagem(@Valid @RequestBody ChatRequest requisicao) { // ADICIONADO @Valid
        // Se o front não enviar um sessionId, gera um novo UUID automaticamente
        String sessionId = (requisicao.sessionId() == null || requisicao.sessionId().isBlank())
                ? UUID.randomUUID().toString()
                : requisicao.sessionId();

        String respostaTexto = geminiService.conversar(sessionId, requisicao.texto());

        return new ChatResponse(respostaTexto, sessionId);
    }

    // Receber o ID da sessão na URL: DELETE /api/chat/{sessionId}
    @DeleteMapping("/{sessionId}")
    public ResponseEntity<Void> limparHistorico(@PathVariable String sessionId) {
        geminiService.limparHistorico(sessionId);
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/health")
    public ResponseEntity<java.util.Map<String, String>> health() {
        return ResponseEntity.ok(java.util.Map.of("status", "UP"));
    }
}