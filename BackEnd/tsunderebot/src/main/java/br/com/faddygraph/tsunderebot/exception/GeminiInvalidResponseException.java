package br.com.faddygraph.tsunderebot.exception;

public class GeminiInvalidResponseException extends GeminiException {
    public GeminiInvalidResponseException(String message) {
        super(message, 502);
    }
}