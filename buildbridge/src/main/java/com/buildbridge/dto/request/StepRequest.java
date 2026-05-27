package com.buildbridge.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class StepRequest {
    @NotBlank(message = "Step title is required")
    private String title;

    @NotBlank(message = "Step description is required")
    private String description;

    @NotNull(message = "Step type is required")
    private String type;  // "WORK" or "PAYMENT"

    @Positive(message = "Step order must be positive")
    private Integer stepOrder;

    // Getters and setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Integer getStepOrder() { return stepOrder; }
    public void setStepOrder(Integer stepOrder) { this.stepOrder = stepOrder; }
}