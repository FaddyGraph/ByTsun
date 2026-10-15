package br.com.faddygraph.tsunderebot.exception;

public class GeminiTimeoutException extends GeminiException {
    public GeminiTimeoutException(String message) {
        super(message, 504);
    }
}