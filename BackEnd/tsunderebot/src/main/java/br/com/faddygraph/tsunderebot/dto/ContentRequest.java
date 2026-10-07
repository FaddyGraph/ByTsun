package br.com.faddygraph.tsunderebot.dto;

import java.util.List;

public record ContentRequest(String role, List<PartRequest> parts) {
    // Construtor auxiliar sem role para uso geral
    public ContentRequest(List<PartRequest> parts) {
        this(null, parts);
    }
}