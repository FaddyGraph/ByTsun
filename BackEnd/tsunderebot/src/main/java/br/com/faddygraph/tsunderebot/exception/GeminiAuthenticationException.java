package br.com.faddygraph.tsunderebot.exception;

public class GeminiAuthenticationException extends GeminiException {
    public GeminiAuthenticationException(String message) {
        super(message, 401);
    }
}