package com.buildbridge.dto.request;

public class SettingsRequest {
    private Boolean darkMode;
    private Boolean emailNotifications;
    private String subscriptionPlan;  // e.g., "BASIC", "PRO"

    // Getters and setters
    public Boolean getDarkMode() { return darkMode; }
    public void setDarkMode(Boolean darkMode) { this.darkMode = darkMode; }
    public Boolean getEmailNotifications() { return emailNotifications; }
    public void setEmailNotifications(Boolean emailNotifications) { this.emailNotifications = emailNotifications; }
    public String getSubscriptionPlan() { return subscriptionPlan; }
    public void setSubscriptionPlan(String subscriptionPlan) { this.subscriptionPlan = subscriptionPlan; }
}