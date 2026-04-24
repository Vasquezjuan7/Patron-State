package com.ucc.statepattern;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/subscription")
public class SubscriptionController {

    private final SubscriptionContext context;
    private final PdfService pdfService;

    @Autowired
    public SubscriptionController(SubscriptionContext context, PdfService pdfService) {
        this.context = context;
        this.pdfService = pdfService;
    }

    @GetMapping("/state")
    public Map<String, Object> getState() {
        return buildResponse();
    }

    @PostMapping("/access")
    public Map<String, Object> accessContent() {
        context.accessContent();
        return buildResponse();
    }

    @PostMapping("/pay")
    public Map<String, Object> pay() {
        String oldState = context.getCurrentStateName();
        context.pay();
        String newState = context.getCurrentStateName();
        
        // If a payment resulted in a state upgrade (e.g., Trial->Premium or Premium->Family)
        if (!oldState.equals(newState)) {
            String pdfBase64 = pdfService.generateInvoiceBase64(newState);
            context.setLatestInvoiceBase64(pdfBase64);
            context.addLog("Factura PDF generada exitosamente para el plan: " + newState);
        }
        
        return buildResponse();
    }

    @PostMapping("/cancel")
    public Map<String, Object> cancel() {
        context.cancel();
        return buildResponse();
    }

    @PostMapping("/suspend")
    public Map<String, Object> suspend() {
        context.addLog("--- SIMULANDO SUSPENSIÓN POR FALTA DE PAGO ---");
        context.setState(new SuspendedState());
        return buildResponse();
    }
    
    @PostMapping("/clear-logs")
    public Map<String, Object> clearLogs() {
        context.clearLogs();
        return buildResponse();
    }

    @PostMapping("/clear-history")
    public Map<String, Object> clearHistory() {
        context.clearHistory();
        return buildResponse();
    }

    private Map<String, Object> buildResponse() {
        Map<String, Object> response = new HashMap<>();
        response.put("currentState", context.getCurrentStateName());
        response.put("logs", context.getLogs());
        response.put("stateHistory", context.getStateHistory());
        response.put("latestInvoiceBase64", context.getLatestInvoiceBase64());
        return response;
    }
}
