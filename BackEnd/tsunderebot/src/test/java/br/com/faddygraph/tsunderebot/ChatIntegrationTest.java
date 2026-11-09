package br.com.faddygraph.tsunderebot;

import br.com.faddygraph.tsunderebot.client.GeminiApiClient;
import br.com.faddygraph.tsunderebot.controller.TsundereController;
import br.com.faddygraph.tsunderebot.dto.*;
import br.com.faddygraph.tsunderebot.service.GeminiService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.nio.charset.StandardCharsets;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@ExtendWith(MockitoExtension.class)
class ChatIntegrationTest {

    private MockMvc mockMvc;

    @Mock
    private GeminiApiClient apiClient;

    private GeminiService geminiService;
    private TsundereController tsundereController;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    void setUp() throws Exception {
        // Carrega o prompt mockado para inicializar o GeminiService real
        String promptMock = "Você é a Bytsun, uma tutora socrática e tsundere.";
        ByteArrayResource resourceMock = new ByteArrayResource(promptMock.getBytes(StandardCharsets.UTF_8));

        // Instancia os componentes reais integrados
        geminiService = new GeminiService(apiClient, resourceMock);
        tsundereController = new TsundereController(geminiService);

        // Configura o MockMvc em modo standalone (sem subir contexto web pesado do Spring)
        mockMvc = MockMvcBuilders.standaloneSetup(tsundereController).build();
    }

    @Test
    @DisplayName("Teste de Integração do Fluxo: Controller -> Service -> Mock Client (Sem Rede)")
    void testFluxoCompletoSemRede() throws Exception {
        // Arrange
        GeminiResponse mockResponse = new GeminiResponse(
                List.of(new CandidateResponse(
                        new ContentResponse(List.of(new PartResponse("Hmph! Sou um mock de integração! Funciono sem internet!")))
                ))
        );
        when(apiClient.enviarPrompt(any(GeminiRequest.class))).thenReturn(mockResponse);

        String requestBody = """
                {
                    "texto": "Oi Bytsun, estou testando a integração",
                    "sessionId": "sessao-integracao-777"
                }
                """;

        // Act & Assert
        mockMvc.perform(post("/api/chat")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.resposta").value("Hmph! Sou um mock de integração! Funciono sem internet!"))
                .andExpect(jsonPath("$.sessionId").value("sessao-integracao-777"));
    }
}