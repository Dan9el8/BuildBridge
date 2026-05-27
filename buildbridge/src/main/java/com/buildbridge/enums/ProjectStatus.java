package com.buildbridge.enums;

public enum ProjectStatus {
    DRAFT,        // Owner is still editing
    OPEN,         // Accepting proposals
    IN_PROGRESS,  // Proposal accepted, steps defined, agreement signed
    COMPLETED,    // All steps done
    CANCELLED
}