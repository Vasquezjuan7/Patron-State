package com.ucc.statepattern;

public class PremiumState implements SubscriptionState {
    @Override
    public void accessContent(SubscriptionContext context) {
        context.addLog("Acceso concedido. ¡Disfruta tu contenido Premium sin anuncios!");
    }

    @Override
    public void pay(SubscriptionContext context) {
        context.addLog("Pago extra recibido. ¡Mejorando a Plan Familiar (4 Pantallas)!");
        context.setState(new FamilyState());
    }

    @Override
    public void cancel(SubscriptionContext context) {
        context.addLog("Suscripción Premium cancelada por completo. Regresando a Plan Gratis.");
        context.setState(new FreeState());
    }

    @Override
    public String getStateName() {
        return "Premium";
    }
}
