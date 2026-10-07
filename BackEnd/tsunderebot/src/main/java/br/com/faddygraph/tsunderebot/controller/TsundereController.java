package br.com.faddygraph.tsunderebot.controller;

import br.com.faddygraph.tsunderebot.service.GeminiService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
public class TsundereController {

    private final GeminiService geminiService;

    public TsundereController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    public record MensagemUsuario(String texto) {}

    @PostMapping
    public String enviarMensagem(@RequestBody MensagemUsuario mensagem) {
        // Chama o service passando a mensagem do usuário
        return geminiService.conversar(mensagem.texto());
    }
    @DeleteMapping
    public ResponseEntity<Void> limparHistorico() {
        geminiService.limparHistorico();
        return ResponseEntity.noContent().build(); // Retorna HTTP 204 sem corpo
    }
}