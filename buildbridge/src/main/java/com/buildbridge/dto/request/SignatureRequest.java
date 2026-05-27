package com.buildbridge.dto.request;

import jakarta.validation.constraints.NotBlank;

public class SignatureRequest {
    @NotBlank(message = "Signature data is required")
    private String signatureData;  // base64 encoded image or typed name

    @NotBlank(message = "Signer name is required")
    private String signerName;

    private boolean consent = true;

    // Getters and setters
    public String getSignatureData() { return signatureData; }
    public void setSignatureData(String signatureData) { this.signatureData = signatureData; }
    public String getSignerName() { return signerName; }
    public void setSignerName(String signerName) { this.signerName = signerName; }
    public boolean isConsent() { return consent; }
    public void setConsent(boolean consent) { this.consent = consent; }
}