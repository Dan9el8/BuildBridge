package com.buildbridge.dto.response;

import java.time.LocalDateTime;
import java.util.List;

public class StepResponse {
    private Long id;
    private Long projectId;
    private Integer stepOrder;
    private String title;
    private String description;
    private String type;      // WORK or PAYMENT
    private String status;    // NOT_STARTED, IN_PROGRESS, AWAITING_APPROVAL, APPROVED, REJECTED
    private LocalDateTime dueDate;
    private List<MediaResponse> media;   // embedded media list

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getProjectId() { return projectId; }
    public void setProjectId(Long projectId) { this.projectId = projectId; }
    public Integer getStepOrder() { return stepOrder; }
    public void setStepOrder(Integer stepOrder) { this.stepOrder = stepOrder; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getDueDate() { return dueDate; }
    public void setDueDate(LocalDateTime dueDate) { this.dueDate = dueDate; }
    public List<MediaResponse> getMedia() { return media; }
    public void setMedia(List<MediaResponse> media) { this.media = media; }
}