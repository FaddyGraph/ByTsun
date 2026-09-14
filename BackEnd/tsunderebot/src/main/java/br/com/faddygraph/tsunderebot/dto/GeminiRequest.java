package br.com.faddygraph.tsunderebot.dto;

import java.util.List;

// A requisição
public record GeminiRequest(
        List<ContentRequest> contents
) {}