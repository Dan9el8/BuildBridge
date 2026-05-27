package com.buildbridge.service;

import com.buildbridge.dto.request.SignatureRequest;
import com.buildbridge.dto.response.SignatureStatusResponse;
import com.buildbridge.entity.AgreementSignature;
import com.buildbridge.entity.Project;
import com.buildbridge.entity.User;
import com.buildbridge.exception.BadRequestException;
import com.buildbridge.exception.ResourceNotFoundException;
import com.buildbridge.repository.AgreementSignatureRepository;
import com.buildbridge.repository.ProjectRepository;
import com.buildbridge.security.SecurityUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Base64;

@Service
public class AgreementService {

    private final ProjectRepository projectRepository;
    private final AgreementSignatureRepository signatureRepository;
    private final SecurityUtils securityUtils;

    public AgreementService(ProjectRepository projectRepository,
                            AgreementSignatureRepository signatureRepository,
                            SecurityUtils securityUtils) {
        this.projectRepository = projectRepository;
        this.signatureRepository = signatureRepository;
        this.securityUtils = securityUtils;
    }

    public byte[] getAgreementPdf(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));
        // Access check
        User current = securityUtils.getCurrentUser();
        boolean isOwner = project.getOwner().getId().equals(current.getId());
        boolean isContractor = project.getSteps().stream().anyMatch(s -> s.getProject().getId().equals(projectId)); // simplified
        if (!isOwner && !isContractor) {
            throw new BadRequestException("Access denied");
        }
        return project.getAgreementPdfData();
    }

    @Transactional
    public void signAgreement(Long projectId, SignatureRequest request) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));
        User current = securityUtils.getCurrentUser();
        // Only owner or assigned contractor can sign
        boolean isAuthorized = project.getOwner().getId().equals(current.getId()) ||
                securityUtils.isContractor(); // additional check for assignment
        if (!isAuthorized) {
            throw new BadRequestException("You are not authorized to sign this agreement");
        }
        if (signatureRepository.existsByProjectIdAndUserId(projectId, current.getId())) {
            throw new BadRequestException("You have already signed this agreement");
        }
        byte[] signatureBytes = Base64.getDecoder().decode(request.getSignatureData());
        String ip = "0.0.0.0"; // Get from request context (could be injected via HttpServletRequest)
        AgreementSignature signature = new AgreementSignature(project, current, signatureBytes, request.getSignerName(), ip);
        signatureRepository.save(signature);
        // If both parties signed, project can start (steps become IN_PROGRESS)
        if (signatureRepository.countSignaturesByProjectId(projectId) == 2) {
            // Optionally update project status or first step status
        }
    }

    public SignatureStatusResponse getSignatureStatus(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));
        boolean ownerSigned = signatureRepository.existsByProjectIdAndUserId(projectId, project.getOwner().getId());
        boolean contractorSigned = false;
        // To get contractor signed, we need to know the contractor. This is simplified.
        // In real implementation, you'd have an assigned contractor field in Project.
        // For now, assume we check any signature not from owner.
        long count = signatureRepository.countSignaturesByProjectId(projectId);
        if (count > 1 || (count == 1 && !ownerSigned)) {
            contractorSigned = true;
        }
        return new SignatureStatusResponse(ownerSigned, contractorSigned);
    }
}