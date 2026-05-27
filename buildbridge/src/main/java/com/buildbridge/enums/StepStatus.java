package com.buildbridge.enums;

public enum StepStatus {
    NOT_STARTED,          // Initial state
    IN_PROGRESS,          // Contractor working
    AWAITING_APPROVAL,    // Contractor marked ready, owner must approve
    APPROVED,             // Owner approved, move to next step
    REJECTED              // Owner rejected, requires rework
}