package com.buildbridge.service;

import com.buildbridge.dto.request.UpdateProfileRequest;
import com.buildbridge.dto.response.UserProfileResponse;
import com.buildbridge.entity.User;
import com.buildbridge.exception.BadRequestException;
import com.buildbridge.exception.ResourceNotFoundException;
import com.buildbridge.repository.UserRepository;
import com.buildbridge.security.SecurityUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final SecurityUtils securityUtils;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       SecurityUtils securityUtils,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.securityUtils = securityUtils;
        this.passwordEncoder = passwordEncoder;
    }

    public UserProfileResponse getCurrentUserProfile() {
        User user = securityUtils.getCurrentUser();
        return mapToResponse(user);
    }

    @Transactional
    public UserProfileResponse updateProfile(UpdateProfileRequest request) {
        User user = securityUtils.getCurrentUser();
        if (request.getFullName() != null) user.setFullName(request.getFullName());
        if (request.getCompanyName() != null) user.setCompanyName(request.getCompanyName());
        if (request.getPhone() != null) user.setPhone(request.getPhone());
        if (request.getAvatarBase64() != null) {
            // Convert base64 to byte array (simplified – you may use Base64 decoder)
            byte[] avatarBytes = java.util.Base64.getDecoder().decode(request.getAvatarBase64());
            user.setAvatarData(avatarBytes);
        }
        user = userRepository.save(user);
        return mapToResponse(user);
    }

    @Transactional
    public void deleteCurrentUser() {
        User user = securityUtils.getCurrentUser();
        // Soft delete could be implemented by adding a "deleted" flag.
        // For hard delete, ensure dependencies are handled (cascade).
        userRepository.delete(user);
    }

    private UserProfileResponse mapToResponse(User user) {
        UserProfileResponse response = new UserProfileResponse();
        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setFullName(user.getFullName());
        response.setCompanyName(user.getCompanyName());
        response.setPhone(user.getPhone());
        response.setRole(user.getRole());
        response.setAvatarUrl("/api/users/avatar"); // endpoint to serve avatar
        return response;
    }
}