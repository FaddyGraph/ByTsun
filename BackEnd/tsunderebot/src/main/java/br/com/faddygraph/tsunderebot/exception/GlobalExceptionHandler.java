package br.com.faddygraph.tsunderebot.exception;

import br.com.faddygraph.tsunderebot.dto.ErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;
import org.springframework.web.client.ResourceAccessException;

import java.time.LocalDateTime;
import java.util.stream.Collectors;

@RestControllerAdvice
public class GlobalExceptionHandler {

    // NOVO: Tratamento de erros de validação (Bean Validation - @Valid)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidationExceptions(MethodArgumentNotValidException ex) {
        // Coleta todas as mensagens de erro dos campos inválidos
        String errorMessage = ex.getBindingResult().getFieldErrors().stream()
                .map(FieldError::getDefaultMessage)
                .collect(Collectors.joining("; "));

        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.BAD_REQUEST.value(),
                "Validação Falhou (Bad Request)",
                errorMessage
        );
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }

    @ExceptionHandler(GeminiException.class)
    public ResponseEntity<ErrorResponse> handleGeminiException(GeminiException ex) {
        HttpStatus status = HttpStatus.resolve(ex.getStatusCode());
        if (status == null) {
            status = HttpStatus.INTERNAL_SERVER_ERROR;
        }

        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                status.value(),
                status.getReasonPhrase(),
                sanitizeMessage(ex.getMessage())
        );
        return ResponseEntity.status(status).body(error);
    }

    @ExceptionHandler(ResourceAccessException.class)
    public ResponseEntity<ErrorResponse> handleResourceAccessException(ResourceAccessException ex) {
        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.GATEWAY_TIMEOUT.value(),
                "Tempo Esgotado (Gateway Timeout)",
                "Pfff... O Gemini demorou demais para responder. Tente mandar a mensagem de novo!"
        );
        return ResponseEntity.status(HttpStatus.GATEWAY_TIMEOUT).body(error);
    }

    @ExceptionHandler(HttpClientErrorException.Unauthorized.class)
    public ResponseEntity<ErrorResponse> handleUnauthorized(HttpClientErrorException.Unauthorized ex) {
        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.UNAUTHORIZED.value(),
                "Não Autorizado (Unauthorized)",
                "Erro de autenticação: Parece que você mexeu onde não devia. A chave da API não é válida!"
        );
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
    }

    // Tratamento unificado para limites e sobrecargas
    @ExceptionHandler({HttpServerErrorException.ServiceUnavailable.class, HttpClientErrorException.TooManyRequests.class})
    public ResponseEntity<ErrorResponse> handleServiceUnavailableOrTooMany(Exception ex) {
        int statusCode = (ex instanceof HttpClientErrorException.TooManyRequests)
                ? HttpStatus.TOO_MANY_REQUESTS.value()
                : HttpStatus.SERVICE_UNAVAILABLE.value();

        String errorName = (statusCode == 429) ? "Muitas Requisições (Too Many Requests)" : "Serviço Indisponível (Service Unavailable)";

        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                statusCode,
                errorName,
                "Baka! O servidor do Gemini está ocupado agora ou estouramos o limite gratuito. Dá um tempo e tenta de novo."
        );
        return ResponseEntity.status(statusCode).body(error);
    }

    //Evita a exposição acidental de chaves de API nos retornos das exceptions genéricas
    private String sanitizeMessage(String message) {
        if (message == null) return "Erro desconhecido";
        return message.replaceAll("AIza[0-9A-Za-z-_]{35}", "[REDACTED_API_KEY]");
    }
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ErrorResponse> handleIllegalArgumentException(IllegalArgumentException ex) {
        ErrorResponse error = new ErrorResponse(
                LocalDateTime.now(),
                HttpStatus.BAD_REQUEST.value(),
                "Requisição Inválida (Bad Request)",
                ex.getMessage()
        );
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }
}