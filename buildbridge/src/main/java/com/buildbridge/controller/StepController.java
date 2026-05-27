package com.buildbridge.controller;

import com.buildbridge.dto.request.StepRequest;
import com.buildbridge.dto.response.StepResponse;
import com.buildbridge.service.StepService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects/{projectId}/steps")
public class StepController {

    private final StepService stepService;

    public StepController(StepService stepService) {
        this.stepService = stepService;
    }

    // Contractor: define steps (list of steps)
    @PostMapping
    public ResponseEntity<List<StepResponse>> defineSteps(@PathVariable Long projectId,
                                                           @Valid @RequestBody List<StepRequest> steps) {
        List<StepResponse> savedSteps = stepService.defineSteps(projectId, steps);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedSteps);
    }

    // Both parties: list steps for a project
    @GetMapping
    public ResponseEntity<List<StepResponse>> getSteps(@PathVariable Long projectId) {
        return ResponseEntity.ok(stepService.getStepsByProject(projectId));
    }

    // Contractor: update a specific step (only if NOT_STARTED)
    @PutMapping("/{stepId}")
    public ResponseEntity<StepResponse> updateStep(@PathVariable Long projectId,
                                                    @PathVariable Long stepId,
                                                    @Valid @RequestBody StepRequest request) {
        return ResponseEntity.ok(stepService.updateStep(stepId, request));
    }

    // Contractor: mark step as ready for approval (WORK steps only)
    @PatchMapping("/{stepId}/ready")
    public ResponseEntity<StepResponse> markStepReady(@PathVariable Long stepId) {
        return ResponseEntity.ok(stepService.markStepReady(stepId));
    }

    // Owner: approve a step
    @PatchMapping("/{stepId}/approve")
    public ResponseEntity<StepResponse> approveStep(@PathVariable Long stepId) {
        return ResponseEntity.ok(stepService.approveStep(stepId));
    }

    // Owner: reject a step (requires rework)
    @PatchMapping("/{stepId}/reject")
    public ResponseEntity<StepResponse> rejectStep(@PathVariable Long stepId) {
        return ResponseEntity.ok(stepService.rejectStep(stepId));
    }
}
