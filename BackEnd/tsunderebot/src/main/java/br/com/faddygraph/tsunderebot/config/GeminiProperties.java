package br.com.faddygraph.tsunderebot.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "gemini")
public record GeminiProperties(
        String apiUrl,
        String apiKey
) {}