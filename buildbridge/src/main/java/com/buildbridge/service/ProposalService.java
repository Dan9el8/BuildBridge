package com.buildbridge.service;

import com.buildbridge.dto.request.ProposalRequest;
import com.buildbridge.dto.response.ProposalResponse;
import com.buildbridge.entity.Project;
import com.buildbridge.entity.Proposal;
import com.buildbridge.entity.User;
import com.buildbridge.enums.ProjectStatus;
import com.buildbridge.enums.ProposalStatus;
import com.buildbridge.exception.BadRequestException;
import com.buildbridge.exception.ResourceNotFoundException;
import com.buildbridge.repository.ProjectRepository;
import com.buildbridge.repository.ProposalRepository;
import com.buildbridge.security.SecurityUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProposalService {

    private final ProposalRepository proposalRepository;
    private final ProjectRepository projectRepository;
    private final SecurityUtils securityUtils;

    public ProposalService(ProposalRepository proposalRepository,
                           ProjectRepository projectRepository,
                           SecurityUtils securityUtils) {
        this.proposalRepository = proposalRepository;
        this.projectRepository = projectRepository;
        this.securityUtils = securityUtils;
    }

    @Transactional
    public ProposalResponse submitProposal(Long projectId, ProposalRequest request) {
        if (!securityUtils.isContractor()) {
            throw new BadRequestException("Only contractors can submit proposals");
        }
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));
        if (project.getStatus() != ProjectStatus.OPEN) {
            throw new BadRequestException("Proposals can only be submitted to OPEN projects");
        }
        User contractor = securityUtils.getCurrentUser();
        if (proposalRepository.existsByProjectIdAndContractorId(projectId, contractor.getId())) {
            throw new BadRequestException("You have already submitted a proposal for this project");
        }
        Proposal proposal = new Proposal(project, contractor, request.getCoverLetter(),
                request.getBidAmount(), request.getEstimatedDays());
        proposal = proposalRepository.save(proposal);
        return mapToResponse(proposal);
    }

    public List<ProposalResponse> getProposalsForOwner() {
        User owner = securityUtils.getCurrentUser();
        if (!securityUtils.isProjectOwner()) {
            throw new BadRequestException("Only project owners can view incoming proposals");
        }
        return proposalRepository.findByProjectOwnerId(owner.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<ProposalResponse> getProposalsByContractor() {
        User contractor = securityUtils.getCurrentUser();
        if (!securityUtils.isContractor()) {
            throw new BadRequestException("Only contractors can view their proposals");
        }
        return proposalRepository.findByContractorId(contractor.getId()).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public ProposalResponse acceptProposal(Long proposalId) {
        Proposal proposal = proposalRepository.findById(proposalId)
                .orElseThrow(() -> new ResourceNotFoundException("Proposal", "id", proposalId));
        Project project = proposal.getProject();
        User owner = securityUtils.getCurrentUser();
        if (!project.getOwner().getId().equals(owner.getId())) {
            throw new BadRequestException("Only the project owner can accept proposals");
        }
        if (project.getStatus() != ProjectStatus.OPEN) {
            throw new BadRequestException("Project is not open for proposals");
        }
        proposal.setStatus(ProposalStatus.ACCEPTED.name());  // entity expects String
        project.setStatus(ProjectStatus.IN_PROGRESS);       // entity expects ProjectStatus enum
        // Reject all other proposals for this project
        List<Proposal> others = proposalRepository.findByProjectIdAndStatus(project.getId(), ProposalStatus.PENDING);
        others.forEach(p -> p.setStatus(ProposalStatus.REJECTED.name()));
        proposalRepository.saveAll(others);
        proposalRepository.save(proposal);
        projectRepository.save(project);
        return mapToResponse(proposal);
    }

    @Transactional
    public ProposalResponse rejectProposal(Long proposalId) {
        Proposal proposal = proposalRepository.findById(proposalId)
                .orElseThrow(() -> new ResourceNotFoundException("Proposal", "id", proposalId));
        Project project = proposal.getProject();
        if (!project.getOwner().getId().equals(securityUtils.getCurrentUser().getId())) {
            throw new BadRequestException("Only the project owner can reject proposals");
        }
        proposal.setStatus(ProposalStatus.REJECTED.name());
        proposal = proposalRepository.save(proposal);
        return mapToResponse(proposal);
    }

    private ProposalResponse mapToResponse(Proposal proposal) {
        ProposalResponse resp = new ProposalResponse();
        resp.setId(proposal.getId());
        resp.setProjectId(proposal.getProject().getId());
        resp.setProjectTitle(proposal.getProject().getTitle());
        resp.setContractorId(proposal.getContractor().getId());
        resp.setContractorName(proposal.getContractor().getFullName());
        resp.setCoverLetter(proposal.getCoverLetter());
        resp.setBidAmount(proposal.getBidAmount());
        resp.setEstimatedDays(proposal.getEstimatedDays());
        resp.setStatus(proposal.getStatus());
        resp.setSubmittedAt(proposal.getSubmittedAt());
        return resp;
    }
}