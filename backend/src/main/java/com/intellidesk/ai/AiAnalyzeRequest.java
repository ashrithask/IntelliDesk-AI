package com.intellidesk.ai;
import jakarta.validation.constraints.NotBlank;
public record AiAnalyzeRequest(@NotBlank String title,@NotBlank String description) {}
