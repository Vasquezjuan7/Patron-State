package com.ucc.statepattern;

public class FreeState implements SubscriptionState {
    private void displayAd(SubscriptionContext context) {
        context.addLog("[ANUNCIO] Mostrando publicidad obligatoria de 5 segundos...");
        try {
            Thread.sleep(5000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            context.addLog("[ERROR] El anuncio fue interrumpido.");
        }
    }

    @Override
    public void accessContent(SubscriptionContext context) {
        displayAd(context);
        context.addLog("Acceso concedido. Disfruta del contenido gratuito.");
    }

    @Override
    public void pay(SubscriptionContext context) {
        context.addLog("Pago procesado exitosamente. Actualizando a Plan Premium...");
        context.setState(new PremiumState());
    }

    @Override
    public void cancel(SubscriptionContext context) {
        context.addLog("Aviso: Ya te encuentras en el Plan Gratis. Contacta a soporte para eliminar la cuenta.");
    }

    @Override
    public String getStateName() {
        return "Gratis";
    }
}
