package com.buildbridge.dto.response;

public class SignatureStatusResponse {
    private boolean ownerSigned;
    private boolean contractorSigned;
    private boolean fullySigned;

    public SignatureStatusResponse(boolean ownerSigned, boolean contractorSigned) {
        this.ownerSigned = ownerSigned;
        this.contractorSigned = contractorSigned;
        this.fullySigned = ownerSigned && contractorSigned;
    }

    // Getters
    public boolean isOwnerSigned() { return ownerSigned; }
    public boolean isContractorSigned() { return contractorSigned; }
    public boolean isFullySigned() { return fullySigned; }
}
