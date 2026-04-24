package com.ucc.statepattern;

public interface SubscriptionState {
    void accessContent(SubscriptionContext context);
    void pay(SubscriptionContext context);
    void cancel(SubscriptionContext context);
    String getStateName();
}
