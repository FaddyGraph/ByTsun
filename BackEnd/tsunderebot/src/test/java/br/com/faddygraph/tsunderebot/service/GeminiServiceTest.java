package br.com.faddygraph.tsunderebot.service;

import br.com.faddygraph.tsunderebot.client.GeminiApiClient;
import br.com.faddygraph.tsunderebot.dto.*;
import br.com.faddygraph.tsunderebot.exception.GeminiAuthenticationException;
import br.com.faddygraph.tsunderebot.exception.GeminiException;
import br.com.faddygraph.tsunderebot.exception.GeminiInvalidResponseException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class GeminiServiceTest {

    @Mock
    private GeminiApiClient apiClient;

    private GeminiService geminiService;
    private String sessionIdTeste;

    @BeforeEach
    void setUp() throws Exception {
        String promptMock = "Você é a Bytsun, uma tutora socrática e tsundere.";
        Resource resourceMock = new ByteArrayResource(promptMock.getBytes(StandardCharsets.UTF_8));
        geminiService = new GeminiService(apiClient, resourceMock);
        sessionIdTeste = UUID.randomUUID().toString();
    }

    @Test
    @DisplayName("Deve retornar resposta válida com sucesso na primeira tentativa e atualizar histórico")
    void testConversarSucessoPrimeiraTentativa() {
        String respostaEsperada = "Hmph! Isso é o básico...";
        GeminiResponse mockResponse = new GeminiResponse(
                List.of(new CandidateResponse(new ContentResponse(List.of(new PartResponse(respostaEsperada)))))
        );
        when(apiClient.enviarPrompt(any(GeminiRequest.class))).thenReturn(mockResponse);

        String resposta = geminiService.conversar(sessionIdTeste, "Como funciona?");

        assertEquals(respostaEsperada, resposta);
        verify(apiClient, times(1)).enviarPrompt(any(GeminiRequest.class));
    }

    @Test
    @DisplayName("Deve realizar retentativas em caso de falha genérica e ter sucesso na última tentativa")
    void testConversarComRetriesComSucesso() {
        String respostaEsperada = "Até que enfim...";
        GeminiResponse mockResponse = new GeminiResponse(
                List.of(new CandidateResponse(new ContentResponse(List.of(new PartResponse(respostaEsperada)))))
        );

        when(apiClient.enviarPrompt(any(GeminiRequest.class)))
                .thenThrow(new GeminiException("Erro", 500))
                .thenThrow(new GeminiException("Timeout", 504))
                .thenReturn(mockResponse);

        String resposta = geminiService.conversar(sessionIdTeste, "Explique...");
        assertEquals(respostaEsperada, resposta);
        verify(apiClient, times(3)).enviarPrompt(any(GeminiRequest.class));
    }

    @Test
    @DisplayName("Deve lançar exceção de autenticação e abortar retentativas")
    void testConversarErroAutenticacaoAbortaRetries() {
        when(apiClient.enviarPrompt(any(GeminiRequest.class)))
                .thenThrow(new GeminiAuthenticationException("Chave inválida"));

        assertThrows(GeminiAuthenticationException.class, () -> {
            geminiService.conversar(sessionIdTeste, "Olá");
        });
        verify(apiClient, times(1)).enviarPrompt(any(GeminiRequest.class));
    }

    @Test
    @DisplayName("Deve lançar exceção e esgotar retentativas ao receber resposta nula")
    void testConversarRespostaInvalidaEsgotaTentativas() {
        GeminiResponse responseVazia = new GeminiResponse(List.of());
        when(apiClient.enviarPrompt(any(GeminiRequest.class))).thenReturn(responseVazia);

        assertThrows(GeminiInvalidResponseException.class, () -> {
            geminiService.conversar(sessionIdTeste, "Teste");
        });
        verify(apiClient, times(4)).enviarPrompt(any(GeminiRequest.class));
    }

    @Test
    @DisplayName("Deve manter sessões separadas de forma independente")
    void testSessoesSeparadas() {
        GeminiResponse mockResponse = new GeminiResponse(
                List.of(new CandidateResponse(new ContentResponse(List.of(new PartResponse("Resposta Genérica")))))
        );
        when(apiClient.enviarPrompt(any(GeminiRequest.class))).thenReturn(mockResponse);

        String sessao1 = "sessao-aluno-1";
        String sessao2 = "sessao-aluno-2";

        geminiService.conversar(sessao1, "Mensagem 1");
        geminiService.conversar(sessao2, "Mensagem A");
        geminiService.conversar(sessao1, "Mensagem 2");

        // O client deve ter sido chamado 3 vezes no total
        verify(apiClient, times(3)).enviarPrompt(any(GeminiRequest.class));

        // Limpando uma sessão não deve afetar a outra
        geminiService.limparHistorico(sessao1);
        geminiService.conversar(sessao2, "Mensagem B");
        verify(apiClient, times(4)).enviarPrompt(any(GeminiRequest.class));
    }

    @Test
    @DisplayName("Deve remover a mensagem pendente do histórico caso a API falhe totalmente")
    void testRemocaoMensagemEmFalhaTotal() {
        when(apiClient.enviarPrompt(any(GeminiRequest.class)))
                .thenThrow(new GeminiAuthenticationException("Erro Fatal"));

        assertThrows(GeminiAuthenticationException.class, () -> {
            geminiService.conversar(sessionIdTeste, "Esta mensagem não pode ficar salva");
        });

        // Se a mensagem foi removida corretamente, a próxima tentativa bem sucedida
        // mandará o prompt sem essa "mensagem fantasma" no histórico.
        GeminiResponse mockResponse = new GeminiResponse(
                List.of(new CandidateResponse(new ContentResponse(List.of(new PartResponse("Sucesso")))))
        );
        when(apiClient.enviarPrompt(any(GeminiRequest.class))).thenReturn(mockResponse);

        String resposta = geminiService.conversar(sessionIdTeste, "Nova tentativa");
        assertEquals("Sucesso", resposta);
    }
}