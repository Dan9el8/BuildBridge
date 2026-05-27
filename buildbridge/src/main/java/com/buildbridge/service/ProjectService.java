package com.buildbridge.service;

import com.buildbridge.dto.request.ProjectRequest;
import com.buildbridge.dto.response.ProjectResponse;
import com.buildbridge.entity.Project;
import com.buildbridge.entity.User;
import com.buildbridge.enums.ProjectStatus;
import com.buildbridge.exception.BadRequestException;
import com.buildbridge.exception.ResourceNotFoundException;
import com.buildbridge.repository.ProjectRepository;
import com.buildbridge.security.SecurityUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final PdfGenerationService pdfGenerationService;
    private final SecurityUtils securityUtils;

    public ProjectService(ProjectRepository projectRepository,
                          PdfGenerationService pdfGenerationService,
                          SecurityUtils securityUtils) {
        this.projectRepository = projectRepository;
        this.pdfGenerationService = pdfGenerationService;
        this.securityUtils = securityUtils;
    }

    @Transactional
    public ProjectResponse createProject(ProjectRequest request) {
        User owner = securityUtils.getCurrentUser();
        if (!securityUtils.isProjectOwner()) {
            throw new BadRequestException("Only project owners can create projects");
        }
        Project project = new Project(owner, request.getTitle(), request.getDescription(),
                request.getBudget(), request.getLocation());
        // Generate agreement PDF
        byte[] pdfData = pdfGenerationService.generateAgreementPdf(project, owner, null);
        project.setAgreementPdfData(pdfData);
        project = projectRepository.save(project);
        return mapToResponse(project);
    }

    public List<ProjectResponse> getProjectsByCurrentUser() {
        User current = securityUtils.getCurrentUser();
        if (securityUtils.isProjectOwner()) {
            return projectRepository.findByOwnerId(current.getId()).stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        } else {
            return List.of();
        }
    }

    public List<ProjectResponse> getOpenProjects() {
        return projectRepository.findByStatus(ProjectStatus.OPEN).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public ProjectResponse getProjectById(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", id));
        User current = securityUtils.getCurrentUser();
        boolean isOwner = project.getOwner().getId().equals(current.getId());
        boolean isOpen = project.getStatus() == ProjectStatus.OPEN;
        if (!isOwner && !isOpen) {
            throw new BadRequestException("You do not have access to this project");
        }
        return mapToResponse(project);
    }

    @Transactional
    public ProjectResponse updateProject(Long id, ProjectRequest request) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", id));
        if (!project.getOwner().getId().equals(securityUtils.getCurrentUser().getId())) {
            throw new BadRequestException("Only the owner can update this project");
        }
        if (project.getStatus() != ProjectStatus.DRAFT) {
            throw new BadRequestException("Can only update projects in DRAFT status");
        }
        project.setTitle(request.getTitle());
        project.setDescription(request.getDescription());
        project.setBudget(request.getBudget());
        project.setLocation(request.getLocation());
        // Regenerate PDF with updated data
        byte[] pdfData = pdfGenerationService.generateAgreementPdf(project, project.getOwner(), null);
        project.setAgreementPdfData(pdfData);
        project = projectRepository.save(project);
        return mapToResponse(project);
    }

    @Transactional
    public void deleteProject(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", id));
        if (!project.getOwner().getId().equals(securityUtils.getCurrentUser().getId())) {
            throw new BadRequestException("Only the owner can delete this project");
        }
        if (project.getStatus() != ProjectStatus.DRAFT) {
            throw new BadRequestException("Can only delete projects in DRAFT status");
        }
        projectRepository.delete(project);
    }

    @Transactional
    public ProjectResponse publishProject(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", id));
        if (!project.getOwner().getId().equals(securityUtils.getCurrentUser().getId())) {
            throw new BadRequestException("Only the owner can publish this project");
        }
        if (project.getStatus() != ProjectStatus.DRAFT) {
            throw new BadRequestException("Project already published or in progress");
        }
        project.setStatus(ProjectStatus.OPEN);
        project = projectRepository.save(project);
        return mapToResponse(project);
    }

    private ProjectResponse mapToResponse(Project project) {
        ProjectResponse resp = new ProjectResponse();
        resp.setId(project.getId());
        resp.setTitle(project.getTitle());
        resp.setDescription(project.getDescription());
        resp.setBudget(project.getBudget());
        resp.setLocation(project.getLocation());
        resp.setStatus(project.getStatus().name()); // enum to string for JSON
        resp.setOwnerId(project.getOwner().getId());
        resp.setOwnerName(project.getOwner().getFullName());
        resp.setCreatedAt(project.getCreatedAt());
        resp.setAgreementDownloadUrl("/api/projects/" + project.getId() + "/agreement/download");
        return resp;
    }
}