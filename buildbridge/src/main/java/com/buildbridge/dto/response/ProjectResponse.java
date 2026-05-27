package com.buildbridge.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ProjectResponse {
    private Long id;
    private String title;
    private String description;
    private BigDecimal budget;
    private String location;
    private String status;
    private Long ownerId;
    private String ownerName;
    private LocalDateTime createdAt;
    private String agreementDownloadUrl;  // endpoint to download PDF

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public BigDecimal getBudget() { return budget; }
    public void setBudget(BigDecimal budget) { this.budget = budget; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Long getOwnerId() { return ownerId; }
    public void setOwnerId(Long ownerId) { this.ownerId = ownerId; }
    public String getOwnerName() { return ownerName; }
    public void setOwnerName(String ownerName) { this.ownerName = ownerName; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public String getAgreementDownloadUrl() { return agreementDownloadUrl; }
    public void setAgreementDownloadUrl(String agreementDownloadUrl) { this.agreementDownloadUrl = agreementDownloadUrl; }
}