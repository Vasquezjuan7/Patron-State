package com.ucc.statepattern;

import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Component
public class SubscriptionContext {
    private SubscriptionState currentState;
    private List<String> logs;
    private List<String> stateHistory;
    private String latestInvoiceBase64;

    public SubscriptionContext() {
        this.currentState = new TrialState();
        this.logs = new ArrayList<>();
        this.stateHistory = new ArrayList<>();
        this.stateHistory.add(this.currentState.getStateName());
        addLog("Sistema Inicializado. Comenzando en Plan de Prueba (Trial).");
    }

    public void setState(SubscriptionState state) {
        this.currentState = state;
        this.stateHistory.add(state.getStateName());
        addLog("Transición de estado a: " + state.getStateName());
    }
    
    public String getCurrentStateName() {
        return currentState.getStateName();
    }

    public void addLog(String message) {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss"));
        this.logs.add("[" + timestamp + "] " + message);
    }
    
    public List<String> getLogs() {
        return logs;
    }
    
    public void clearLogs() {
        this.logs.clear();
    }
    
    public void clearHistory() {
        this.stateHistory.clear();
        this.stateHistory.add(this.currentState.getStateName()); // Always keep the current state
    }
    
    public List<String> getStateHistory() {
        return stateHistory;
    }
    
    public String getLatestInvoiceBase64() {
        return latestInvoiceBase64;
    }
    
    public void setLatestInvoiceBase64(String invoiceBase64) {
        this.latestInvoiceBase64 = invoiceBase64;
    }

    public void accessContent() {
        currentState.accessContent(this);
    }

    public void pay() {
        currentState.pay(this);
    }

    public void cancel() {
        currentState.cancel(this);
    }
}
