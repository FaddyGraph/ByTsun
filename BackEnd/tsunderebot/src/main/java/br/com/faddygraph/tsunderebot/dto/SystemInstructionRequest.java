package br.com.faddygraph.tsunderebot.dto;

import java.util.List;

public record SystemInstructionRequest(List<PartRequest> parts) {
}