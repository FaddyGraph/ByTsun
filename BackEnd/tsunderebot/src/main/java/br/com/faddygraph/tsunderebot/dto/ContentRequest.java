package br.com.faddygraph.tsunderebot.dto;

import java.util.List;

// O conteúdo que segura as partes
public record ContentRequest(
        List<PartRequest> parts
) {}
