package com.ucc.statepattern;

public class TrialState implements SubscriptionState {
    @Override
    public void accessContent(SubscriptionContext context) {
        context.addLog("Acceso concedido. [AVISO]: Te quedan pocos días de prueba.");
    }

    @Override
    public void pay(SubscriptionContext context) {
        context.addLog("Pago procesado exitosamente. Cambiando a Plan Premium...");
        context.setState(new PremiumState());
    }

    @Override
    public void cancel(SubscriptionContext context) {
        context.addLog("Periodo de Prueba cancelado por completo. Regresando a Plan Gratis.");
        context.setState(new FreeState());
    }

    @Override
    public String getStateName() {
        return "Prueba";
    }
}
