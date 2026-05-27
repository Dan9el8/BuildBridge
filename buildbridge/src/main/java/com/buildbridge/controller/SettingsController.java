package com.buildbridge.controller;

import com.buildbridge.dto.request.SettingsRequest;
import com.buildbridge.dto.response.SettingsResponse;
import com.buildbridge.service.SettingsService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
public class SettingsController {

    private final SettingsService settingsService;

    public SettingsController(SettingsService settingsService) {
        this.settingsService = settingsService;
    }

    @GetMapping
    public ResponseEntity<SettingsResponse> getSettings() {
        return ResponseEntity.ok(settingsService.getCurrentUserSettings());
    }

    @PutMapping
    public ResponseEntity<SettingsResponse> updateSettings(@Valid @RequestBody SettingsRequest request) {
        return ResponseEntity.ok(settingsService.updateSettings(request));
    }

    // Additional endpoint for subscription management (if needed)
    @PatchMapping("/subscription")
    public ResponseEntity<SettingsResponse> updateSubscription(@RequestParam String plan) {
        return ResponseEntity.ok(settingsService.updateSubscription(plan));
    }
}
