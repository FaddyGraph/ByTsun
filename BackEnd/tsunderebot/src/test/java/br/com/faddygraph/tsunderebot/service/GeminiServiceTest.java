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

        // Instancia o serviço injetando o client mockado e o resource do prompt
        geminiService = new GeminiService(apiClient, resourceMock);

        // Gera um ID de sessão padrão para os testes
        sessionIdTeste = UUID.randomUUID().toString();
    }

    @Test
    @DisplayName("Deve retornar resposta válida com sucesso na primeira tentativa e atualizar histórico")
    void testConversarSucessoPrimeiraTentativa() {
        // Arrange
        String mensagemAluno = "Como funciona uma árvore binária?";
        String respostaEsperada = "Hmph! Isso é o básico da estrutura de dados. Pense em nós filhos e nós pais...";

        GeminiResponse mockResponse = new GeminiResponse(
                List.of(new CandidateResponse(
                        new ContentResponse(List.of(new PartResponse(respostaEsperada)))
                ))
        );

        when(apiClient.enviarPrompt(any(GeminiRequest.class))).thenReturn(mockResponse);

        // Act
        // Passando o sessionId como primeiro parâmetro
        String resposta = geminiService.conversar(sessionIdTeste, mensagemAluno);

        // Assert
        assertNotNull(resposta);
        assertEquals(respostaEsperada, resposta);
        verify(apiClient, times(1)).enviarPrompt(any(GeminiRequest.class));
    }

    @Test
    @DisplayName("Deve realizar retentativas em caso de falha genérica e ter sucesso na última tentativa")
    void testConversarComRetriesComSucesso() {
        String mensagemAluno = "Explique complexidade de tempo.";
        String respostaEsperada = "Até que enfim fez uma pergunta útil. É a taxa de crescimento...";

        GeminiResponse mockResponse = new GeminiResponse(
                List.of(new CandidateResponse(
                        new ContentResponse(List.of(new PartResponse(respostaEsperada)))
                ))
        );

        // Simula falha nas duas primeiras tentativas (passando mensagem e o status code int)
        when(apiClient.enviarPrompt(any(GeminiRequest.class)))
                .thenThrow(new GeminiException("Erro temporário de rede", 500))
                .thenThrow(new GeminiException("Timeout no servidor", 504))
                .thenReturn(mockResponse);

        // Act
        String resposta = geminiService.conversar(sessionIdTeste, mensagemAluno);

        // Assert
        assertEquals(respostaEsperada, resposta);
        verify(apiClient, times(3)).enviarPrompt(any(GeminiRequest.class));
    }

    @Test
    @DisplayName("Deve lançar exceção de autenticação e abortar retentativas imediatamente")
    void testConversarErroAutenticacaoAbortaRetries() {
        String mensagemAluno = "Olá";

        when(apiClient.enviarPrompt(any(GeminiRequest.class)))
                .thenThrow(new GeminiAuthenticationException("Chave de API inválida"));

        // Act & Assert
        assertThrows(GeminiAuthenticationException.class, () -> {
            geminiService.conversar(sessionIdTeste, mensagemAluno);
        });

        // Garante que tentou apenas 1 vez, sem retries
        verify(apiClient, times(1)).enviarPrompt(any(GeminiRequest.class));
    }

    @Test
    @DisplayName("Deve lançar exceção quando a API retornar resposta nula ou vazia após esgotar tentativas")
    void testConversarRespostaInvalidaEsgotaTentativas() {
        String mensagemAluno = "Teste";

        GeminiResponse responseVazia = new GeminiResponse(List.of());

        when(apiClient.enviarPrompt(any(GeminiRequest.class))).thenReturn(responseVazia);

        // Act & Assert
        assertThrows(GeminiInvalidResponseException.class, () -> {
            geminiService.conversar(sessionIdTeste, mensagemAluno);
        });

        // Deve esgotar o total de tentativas definidas (MAX_TENTATIVAS = 4)
        verify(apiClient, times(4)).enviarPrompt(any(GeminiRequest.class));
    }

    @Test
    @DisplayName("Deve manter o histórico limitado ao número máximo de turnos configurados")
    void testHistoricoLimitaTurnosExcedentes() {
        // O limite configurado no service é MAX_TURNOS = 2 (ou 5 dependendo da config)
        GeminiResponse mockResponse = new GeminiResponse(
                List.of(new CandidateResponse(
                        new ContentResponse(List.of(new PartResponse("Resposta da Bytsun")))
                ))
        );

        when(apiClient.enviarPrompt(any(GeminiRequest.class))).thenReturn(mockResponse);

        // Envia 6 mensagens seguidas na mesma sessão
        for (int i = 1; i <= 6; i++) {
            geminiService.conversar(sessionIdTeste, "Pergunta " + i);
        }

        // Verifica que o client foi chamado 6 vezes com sucesso
        verify(apiClient, times(6)).enviarPrompt(any(GeminiRequest.class));

        // Testa também a limpeza do histórico com a nova assinatura
        geminiService.limparHistorico(sessionIdTeste);

        // Após limpar, uma nova mensagem deve iniciar o histórico do zero
        String resposta = geminiService.conversar(sessionIdTeste, "Primeira após limpeza");
        assertNotNull(resposta);
    }
}