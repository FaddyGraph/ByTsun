package br.com.faddygraph.tsunderebot.controller;

import br.com.faddygraph.tsunderebot.service.GeminiService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/chat")
public class TsundereController {

    private final GeminiService geminiService;

    public TsundereController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    // Novos DTOs para o contrato
    public record ChatRequest(String texto, String sessionId) {}
    public record ChatResponse(String resposta, String sessionId) {}

    @PostMapping
    public ChatResponse enviarMensagem(@RequestBody ChatRequest requisicao) {
        // Se o front não enviar um sessionId, gera um novo UUID automaticamente
        String sessionId = (requisicao.sessionId() == null || requisicao.sessionId().isBlank())
                ? UUID.randomUUID().toString()
                : requisicao.sessionId();

        String respostaTexto = geminiService.conversar(sessionId, requisicao.texto());

        return new ChatResponse(respostaTexto, sessionId);
    }

    // Ajustado para receber o ID da sessão na URL: DELETE /api/chat/{sessionId}
    @DeleteMapping("/{sessionId}")
    public ResponseEntity<Void> limparHistorico(@PathVariable String sessionId) {
        geminiService.limparHistorico(sessionId);
        return ResponseEntity.noContent().build();
    }
}