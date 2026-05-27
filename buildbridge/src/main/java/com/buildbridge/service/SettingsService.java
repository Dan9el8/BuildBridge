package com.buildbridge.service;

import com.buildbridge.dto.request.SettingsRequest;
import com.buildbridge.dto.response.SettingsResponse;
import com.buildbridge.entity.Settings;
import com.buildbridge.entity.User;
import com.buildbridge.exception.ResourceNotFoundException;
import com.buildbridge.repository.SettingsRepository;
import com.buildbridge.security.SecurityUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SettingsService {

    private final SettingsRepository settingsRepository;
    private final SecurityUtils securityUtils;

    public SettingsService(
            SettingsRepository settingsRepository,
            SecurityUtils securityUtils
    ) {
        this.settingsRepository = settingsRepository;
        this.securityUtils = securityUtils;
    }

    public SettingsResponse getCurrentUserSettings() {

        User user = securityUtils.getCurrentUser();

        Settings settings = settingsRepository
                .findByUser_Id(user.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Settings",
                                "userId",
                                user.getId()
                        )
                );

        return mapToResponse(settings);
    }

    @Transactional
    public SettingsResponse updateSettings(SettingsRequest request) {

        User user = securityUtils.getCurrentUser();

        Settings settings = settingsRepository
                .findByUser_Id(user.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Settings",
                                "userId",
                                user.getId()
                        )
                );

        if (request.getDarkMode() != null) {
            settings.setDarkMode(request.getDarkMode());
        }

        if (request.getEmailNotifications() != null) {
            settings.setEmailNotifications(
                    request.getEmailNotifications()
            );
        }

        if (request.getSubscriptionPlan() != null) {
            settings.setSubscriptionPlan(
                    request.getSubscriptionPlan()
            );
        }

        Settings savedSettings = settingsRepository.save(settings);

        return mapToResponse(savedSettings);
    }

    @Transactional
    public SettingsResponse updateSubscription(String plan) {

        User user = securityUtils.getCurrentUser();

        Settings settings = settingsRepository
                .findByUser_Id(user.getId())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Settings",
                                "userId",
                                user.getId()
                        )
                );

        settings.setSubscriptionPlan(plan);

        Settings savedSettings = settingsRepository.save(settings);

        return mapToResponse(savedSettings);
    }

    private SettingsResponse mapToResponse(Settings settings) {

        SettingsResponse response = new SettingsResponse();

        response.setUserId(settings.getId());
        response.setDarkMode(settings.getDarkMode());
        response.setEmailNotifications(
                settings.getEmailNotifications()
        );
        response.setSubscriptionPlan(
                settings.getSubscriptionPlan()
        );

        return response;
    }
}