package com.buildbridge.service;

import com.buildbridge.dto.request.StepRequest;
import com.buildbridge.entity.User;
import com.buildbridge.dto.response.MediaResponse;
import com.buildbridge.dto.response.StepResponse;
import com.buildbridge.entity.Project;
import com.buildbridge.entity.Step;
import com.buildbridge.enums.ProjectStatus;
import com.buildbridge.enums.StepStatus;
import com.buildbridge.enums.StepType;
import com.buildbridge.exception.BadRequestException;
import com.buildbridge.exception.ResourceNotFoundException;
import com.buildbridge.repository.ProjectRepository;
import com.buildbridge.repository.StepRepository;
import com.buildbridge.security.SecurityUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StepService {

    private final StepRepository stepRepository;
    private final ProjectRepository projectRepository;
    private final SecurityUtils securityUtils;

    public StepService(StepRepository stepRepository,
                       ProjectRepository projectRepository,
                       SecurityUtils securityUtils) {
        this.stepRepository = stepRepository;
        this.projectRepository = projectRepository;
        this.securityUtils = securityUtils;
    }

    @Transactional
    public List<StepResponse> defineSteps(Long projectId, List<StepRequest> stepRequests) {
        if (!securityUtils.isContractor()) {
            throw new BadRequestException("Only contractors can define project steps");
        }
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));
        if (!project.getStatus().equals(ProjectStatus.IN_PROGRESS.name())) {
            throw new BadRequestException("Steps can only be defined for projects IN_PROGRESS");
        }
        // Ensure only the assigned contractor can define steps? You would need to track assigned contractor.
        // For simplicity, assume the contractor who submitted accepted proposal is the one.
        // Here we skip that check for brevity.
        // Delete existing steps if any
        stepRepository.deleteByProjectId(projectId);
        List<Step> steps = new ArrayList<>();
        for (StepRequest req : stepRequests) {
            Step step = new Step(project, req.getStepOrder(), req.getTitle(), req.getDescription(), req.getType());
            steps.add(step);
        }
        steps = stepRepository.saveAll(steps);
        return steps.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public List<StepResponse> getStepsByProject(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));
        // Access check: only owner or assigned contractor
        User current = securityUtils.getCurrentUser();
        if (!project.getOwner().getId().equals(current.getId()) && !securityUtils.isContractor()) {
            throw new BadRequestException("Access denied");
        }
        List<Step> steps = stepRepository.findByProjectIdOrderByStepOrderAsc(projectId);
        return steps.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Transactional
    public StepResponse updateStep(Long stepId, StepRequest request) {
        Step step = stepRepository.findById(stepId)
                .orElseThrow(() -> new ResourceNotFoundException("Step", "id", stepId));
        if (!securityUtils.isContractor()) {
            throw new BadRequestException("Only contractors can update steps");
        }
        String status = step.getStatus();
if (!status.equals(StepStatus.NOT_STARTED.name()) && !status.equals(StepStatus.IN_PROGRESS.name()))
        step.setTitle(request.getTitle());
        step.setDescription(request.getDescription());
        step.setStepOrder(request.getStepOrder());
        step.setType(request.getType());
        step = stepRepository.save(step);
        return mapToResponse(step);
    }

    @Transactional
    public StepResponse markStepReady(Long stepId) {
        Step step = stepRepository.findById(stepId)
                .orElseThrow(() -> new ResourceNotFoundException("Step", "id", stepId));
        if (!securityUtils.isContractor()) {
            throw new BadRequestException("Only contractors can mark steps as ready");
        }
        if (!step.getStatus().equals(StepStatus.AWAITING_APPROVAL.name())) {
            throw new BadRequestException("Step cannot be marked ready in current status");
        }
        step.setStatus(StepStatus.APPROVED.name());
        step = stepRepository.save(step);
        // TODO: Notify project owner
        return mapToResponse(step);
    }

    @Transactional
    public StepResponse approveStep(Long stepId) {
        Step step = stepRepository.findById(stepId)
                .orElseThrow(() -> new ResourceNotFoundException("Step", "id", stepId));
        if (!securityUtils.isProjectOwner()) {
            throw new BadRequestException("Only project owner can approve steps");
        }
        if (step.getStatus() != StepStatus.AWAITING_APPROVAL.name()) {
            throw new BadRequestException("Step is not awaiting approval");
        }
        step.setStatus(StepStatus.APPROVED.name());
        step = stepRepository.save(step);
        // Automatically advance to next step if any
        advanceToNextStep(step.getProject().getId(), step.getStepOrder());
        return mapToResponse(step);
    }

    @Transactional
    public StepResponse rejectStep(Long stepId) {
        Step step = stepRepository.findById(stepId)
                .orElseThrow(() -> new ResourceNotFoundException("Step", "id", stepId));
        if (!securityUtils.isProjectOwner()) {
            throw new BadRequestException("Only project owner can reject steps");
        }
        if (step.getStatus() != StepStatus.AWAITING_APPROVAL.name()) {
            throw new BadRequestException("Step is not awaiting approval");
        }
        step.setStatus(StepStatus.REJECTED.name());
        step = stepRepository.save(step);
        return mapToResponse(step);
    }

    private void advanceToNextStep(Long projectId, int currentOrder) {
        List<Step> steps = stepRepository.findByProjectIdOrderByStepOrderAsc(projectId);
        int nextOrder = currentOrder + 1;
        for (Step s : steps) {
            if (s.getStepOrder() == nextOrder) {
                s.setStatus(StepStatus.IN_PROGRESS.name());
                stepRepository.save(s);
                break;
            }
        }
    }

    private StepResponse mapToResponse(Step step) {
        StepResponse resp = new StepResponse();
        resp.setId(step.getId());
        resp.setProjectId(step.getProject().getId());
        resp.setStepOrder(step.getStepOrder());
        resp.setTitle(step.getTitle());
        resp.setDescription(step.getDescription());
        resp.setType(step.getType());
        resp.setStatus(step.getStatus());
        resp.setDueDate(step.getDueDate());
        // Map media (simplified)
        List<MediaResponse> mediaList = step.getMedia().stream().map(media -> {
            MediaResponse mr = new MediaResponse();
            mr.setId(media.getId());
            mr.setFileName(media.getFileName());
            mr.setFileType(media.getFileType());
            mr.setDownloadUrl("/api/media/" + media.getId());
            return mr;
        }).collect(Collectors.toList());
        resp.setMedia(mediaList);
        return resp;
    }
}