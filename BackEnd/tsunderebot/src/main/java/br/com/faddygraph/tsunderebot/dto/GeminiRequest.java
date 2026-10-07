package br.com.faddygraph.tsunderebot.dto;

import java.util.List;

public record GeminiRequest(
        SystemInstructionRequest systemInstruction,
        List<ContentRequest> contents
) {
}