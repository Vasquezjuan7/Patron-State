package com.ucc.statepattern;

public class FamilyState implements SubscriptionState {
    @Override
    public void accessContent(SubscriptionContext context) {
        context.addLog("Acceso concedido. ¡Modo Multiusuario! Disfrutando contenido hasta en 4 pantallas.");
    }

    @Override
    public void pay(SubscriptionContext context) {
        context.addLog("Aviso: Ya posees el plan máximo (Familiar). No se requieren más pagos.");
    }

    @Override
    public void cancel(SubscriptionContext context) {
        context.addLog("Suscripción Familiar cancelada por completo. Regresando a Plan Gratis.");
        context.setState(new FreeState());
    }

    @Override
    public String getStateName() {
        return "Familiar";
    }
}
