package br.com.faddygraph.tsunderebot.exception;

public class GeminiApiException extends GeminiException {
    public GeminiApiException(String message, int statusCode) {
        super(message, statusCode);
    }
}