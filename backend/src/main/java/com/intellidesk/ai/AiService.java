
package com.intellidesk.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.intellidesk.ticket.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class AiService {

    private static final Logger log = LoggerFactory.getLogger(AiService.class);

    private final RestClient client = RestClient.create();
    private final ObjectMapper mapper = new ObjectMapper();

    @Value("${app.gemini.api-key:}")
    private String apiKey;

    @Value("${app.gemini.model:gemini-2.5-flash}")
    private String model;

    public AiAnalyzeResponse analyze(String title, String description) {

        String prompt = "Act as an IT helpdesk triage assistant. "
                + "Return ONLY valid JSON with keys category "
                + "(NETWORK,HARDWARE,SOFTWARE,ACCESS,EMAIL,OTHER), "
                + "priority (LOW,MEDIUM,HIGH), "
                + "suggestion (safe troubleshooting steps). "
                + "Issue: " + title + ". Details: " + description;

        if (apiKey != null && !apiKey.isBlank()) {
            try {
                JsonNode data = mapper.readTree(extractJson(callGemini(prompt)));

                String category = valid(
                        data.path("category").asText(),
                        "OTHER",
                        TicketCategory.class
                );

                String priority = valid(
                        data.path("priority").asText(),
                        "MEDIUM",
                        TicketPriority.class
                );

                String suggestion = data.path("suggestion")
                        .asText("Contact IT support if the issue continues.");

                return new AiAnalyzeResponse(
                        category, priority, suggestion, "Gemini AI"
                );

            } catch (RestClientResponseException e) {
                log.error("Gemini analyze API error: HTTP {} - {}",
                        e.getStatusCode(), e.getResponseBodyAsString());
            } catch (Exception e) {
                log.error("Gemini analyze failed: {}", e.getMessage(), e);
            }
        } else {
            log.error("Gemini API key is missing or empty.");
        }

        return fallback(title + " " + description);
    }

    public String chat(String question) {

        if (apiKey != null && !apiKey.isBlank()) {
            try {
                return callGemini(
                        "You are IntelliDesk, a careful IT support assistant. "
                        + "Give safe numbered troubleshooting steps. "
                        + "Never ask for passwords, OTPs or secrets. "
                        + "For admin-only or destructive actions, direct the user to IT. "
                        + "Question: " + question
                );

            } catch (RestClientResponseException e) {
                log.error("Gemini chat API error: HTTP {} - {}",
                        e.getStatusCode(), e.getResponseBodyAsString());
            } catch (Exception e) {
                log.error("Gemini chat failed: {}", e.getMessage(), e);
            }
        } else {
            log.error("Gemini API key is missing or empty.");
        }

        return "Gemini AI is currently unavailable. "
                + "Please check the backend logs for the Gemini API error.";
    }

    private String callGemini(String prompt) {

        Map<String, Object> body = Map.of(
                "contents", new Object[]{
                        Map.of("parts", new Object[]{
                                Map.of("text", prompt)
                        })
                },
                "generationConfig", Map.of("temperature", 0.2)
        );

        JsonNode response = client.post()
                .uri(
                        "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={key}",
                        model,
                        apiKey
                )
                .contentType(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .body(JsonNode.class);

        JsonNode text = response == null
                ? null
                : response.path("candidates").path(0)
                        .path("content").path("parts").path(0).path("text");

        if (text == null || text.isMissingNode() || text.asText().isBlank()) {
            throw new IllegalStateException("Gemini returned an empty response.");
        }

        return text.asText();
    }

    private String extractJson(String text) {
        Matcher matcher = Pattern.compile("\\{[\\s\\S]*}").matcher(text);

        if (!matcher.find()) {
            throw new IllegalArgumentException("Gemini did not return valid JSON.");
        }

        return matcher.group();
    }

    private <E extends Enum<E>> String valid(
            String value, String fallback, Class<E> type) {

        try {
            return Enum.valueOf(type, value.trim().toUpperCase()).name();
        } catch (Exception e) {
            return fallback;
        }
    }

    private AiAnalyzeResponse fallback(String input) {

        String s = input.toLowerCase();
        TicketCategory c;

        if (has(s, "wifi", "wi-fi", "internet", "network", "router", "vpn")) {
            c = TicketCategory.NETWORK;
        } else if (has(s, "laptop", "keyboard", "mouse", "monitor", "printer", "hardware")) {
            c = TicketCategory.HARDWARE;
        } else if (has(s, "password", "login", "permission", "access", "account")) {
            c = TicketCategory.ACCESS;
        } else if (has(s, "email", "outlook", "mail", "inbox")) {
            c = TicketCategory.EMAIL;
        } else if (has(s, "application", "software", "install", "crash", "error", "browser")) {
            c = TicketCategory.SOFTWARE;
        } else {
            c = TicketCategory.OTHER;
        }

        TicketPriority p = has(
                s, "urgent", "blocked", "server down",
                "cannot work", "security", "outage"
        ) ? TicketPriority.HIGH : TicketPriority.MEDIUM;

        String advice = switch (c) {
            case NETWORK -> "Check whether other devices are affected. Reconnect to Wi-Fi, verify VPN settings and restart the network adapter. Contact IT if multiple users are affected.";
            case HARDWARE -> "Check power and cable connections, restart the device and note warning lights. Do not open company hardware; contact IT if it persists.";
            case ACCESS -> "Verify the sign-in page and use the approved password reset process. Never share passwords or OTPs.";
            case EMAIL -> "Check internet connectivity, mailbox storage and webmail access. Record any delivery error code.";
            case SOFTWARE -> "Restart the application, check approved updates and capture the exact error message. Avoid unapproved installations.";
            default -> "Restart the affected application or device, record the exact error and when it began, then contact IT if it continues.";
        };

        return new AiAnalyzeResponse(c.name(), p.name(), advice, "Local fallback");
    }

    private boolean has(String s, String... words) {
        for (String word : words) {
            if (s.contains(word)) {
                return true;
            }
        }
        return false;
    }
}
