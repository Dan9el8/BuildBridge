package com.buildbridge.controller;

import com.buildbridge.dto.request.SignatureRequest;
import com.buildbridge.dto.response.SignatureStatusResponse;
import com.buildbridge.service.AgreementService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/projects/{projectId}/agreement")
public class AgreementController {

    private final AgreementService agreementService;

    public AgreementController(AgreementService agreementService) {
        this.agreementService = agreementService;
    }

    // Download agreement PDF
    @GetMapping("/download")
    public ResponseEntity<byte[]> downloadAgreement(@PathVariable Long projectId) {
        byte[] pdfData = agreementService.getAgreementPdf(projectId);
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header("Content-Disposition", "attachment; filename=\"agreement.pdf\"")
                .body(pdfData);
    }

    // Sign the agreement (user must be either owner or contractor)
    @PostMapping("/sign")
    public ResponseEntity<?> signAgreement(@PathVariable Long projectId,
                                           @Valid @RequestBody SignatureRequest request) {
        agreementService.signAgreement(projectId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body("Agreement signed successfully");
    }

    // Check if both parties have signed
    @GetMapping("/signature-status")
    public ResponseEntity<SignatureStatusResponse> getSignatureStatus(@PathVariable Long projectId) {
        SignatureStatusResponse status = agreementService.getSignatureStatus(projectId);
        return ResponseEntity.ok(status);
    }
}
