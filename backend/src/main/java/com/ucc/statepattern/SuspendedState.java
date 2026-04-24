package com.ucc.statepattern;

public class SuspendedState implements SubscriptionState {
    @Override
    public void accessContent(SubscriptionContext context) {
        context.addLog("Acceso denegado. Tu cuenta está suspendida por falta de pago.");
    }

    @Override
    public void pay(SubscriptionContext context) {
        context.addLog("Deuda pagada exitosamente. Restaurando Plan Premium...");
        context.setState(new PremiumState());
    }

    @Override
    public void cancel(SubscriptionContext context) {
        context.addLog("Suscripción cancelada desde el estado de suspensión. Cambiando a Plan Gratis...");
        context.setState(new FreeState());
    }

    @Override
    public String getStateName() {
        return "Suspendido";
    }
}
