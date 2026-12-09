package com.intellidesk.ai;
import jakarta.validation.constraints.NotBlank;
public record AiChatRequest(@NotBlank String question) {}
