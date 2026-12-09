package com.intellidesk.ai;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @RequestMapping("/api/ai")
public class AiController {
 private final AiService service;
 public AiController(AiService service){this.service=service;}
 @PostMapping("/analyze") public AiAnalyzeResponse analyze(@Valid @RequestBody AiAnalyzeRequest r){return service.analyze(r.title(),r.description());}
 @PostMapping("/chat") public Map<String,String> chat(@Valid @RequestBody AiChatRequest r){return Map.of("answer",service.chat(r.question()));}
}
