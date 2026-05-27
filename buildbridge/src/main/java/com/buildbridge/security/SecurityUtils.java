package com.buildbridge.security;

import com.buildbridge.entity.User;
import com.buildbridge.exception.ResourceNotFoundException;
import com.buildbridge.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

@Component
public class SecurityUtils {

    private final UserRepository userRepository;

    public SecurityUtils(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public String getCurrentUserEmail() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            return null;
        }
        Object principal = authentication.getPrincipal();
        if (principal instanceof UserDetails) {
            return ((UserDetails) principal).getUsername();
        }
        return null;
    }

    public User getCurrentUser() {
        String email = getCurrentUserEmail();
        if (email == null) {
            throw new RuntimeException("No authenticated user found");
        }
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
    }

    public boolean hasRole(String role) {
        User currentUser = getCurrentUser();
        return currentUser.getRole().equals(role);
    }

    public boolean isContractor() {
        return hasRole("CONTRACTOR");
    }

    public boolean isProjectOwner() {
        return hasRole("PROJECT_OWNER");
    }
}