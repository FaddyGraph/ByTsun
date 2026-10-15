package br.com.faddygraph.tsunderebot.exception;

public class GeminiException extends RuntimeException {
    private final int statusCode;

    public GeminiException(String menssagem, int statusCode) {
        super(menssagem);
        this.statusCode = statusCode;
    }

    public int getStatusCode() {
        return statusCode;
    }
}