package com.intellidesk.ticket;
import jakarta.validation.constraints.*;
public record TicketRequest(
 @NotBlank @Size(max=140) String title,
 @NotBlank @Size(max=3000) String description,
 @NotBlank @Size(max=100) String requesterName,
 @NotBlank @Email @Size(max=160) String requesterEmail,
 TicketCategory category, TicketPriority priority, TicketStatus status, String aiSuggestion
) {}
