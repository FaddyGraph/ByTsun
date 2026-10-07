package br.com.faddygraph.tsunderebot.dto;
import java.util.List;

public record GeminiResponse(List<CandidateResponse> candidates) {
}