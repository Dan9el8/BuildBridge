package com.buildbridge.controller;

import com.buildbridge.dto.request.ProposalRequest;
import com.buildbridge.dto.response.ProposalResponse;
import com.buildbridge.service.ProposalService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/proposals")
public class ProposalController {

    private final ProposalService proposalService;

    public ProposalController(ProposalService proposalService) {
        this.proposalService = proposalService;
    }

    // Contractor: submit proposal for a project
    @PostMapping("/project/{projectId}")
    public ResponseEntity<ProposalResponse> submitProposal(@PathVariable Long projectId,
                                                            @Valid @RequestBody ProposalRequest request) {
        ProposalResponse response = proposalService.submitProposal(projectId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Owner: get all proposals for his projects (incoming)
    @GetMapping("/incoming")
    public ResponseEntity<List<ProposalResponse>> getProposalsForOwner() {
        return ResponseEntity.ok(proposalService.getProposalsForOwner());
    }

    // Contractor: get his proposals status
    @GetMapping("/my")
    public ResponseEntity<List<ProposalResponse>> getMyProposals() {
        return ResponseEntity.ok(proposalService.getProposalsByContractor());
    }

    // Owner: accept a proposal
    @PutMapping("/{proposalId}/accept")
    public ResponseEntity<ProposalResponse> acceptProposal(@PathVariable Long proposalId) {
        return ResponseEntity.ok(proposalService.acceptProposal(proposalId));
    }

    // Owner: reject a proposal
    @PutMapping("/{proposalId}/reject")
    public ResponseEntity<ProposalResponse> rejectProposal(@PathVariable Long proposalId) {
        return ResponseEntity.ok(proposalService.rejectProposal(proposalId));
    }
}