package com.buildbridge.service;

import com.buildbridge.dto.request.LoginRequest;
import com.buildbridge.dto.request.RegisterRequest;
import com.buildbridge.dto.response.JwtResponse;
import com.buildbridge.entity.Settings;
import com.buildbridge.entity.User;
import com.buildbridge.exception.BadRequestException;
import com.buildbridge.repository.SettingsRepository;
import com.buildbridge.repository.UserRepository;
import com.buildbridge.security.JwtTokenProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final SettingsRepository settingsRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AuthService(AuthenticationManager authenticationManager,
                       UserRepository userRepository,
                       SettingsRepository settingsRepository,
                       PasswordEncoder passwordEncoder,
                       JwtTokenProvider tokenProvider) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.settingsRepository = settingsRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    public JwtResponse authenticate(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return new JwtResponse(jwt, user.getId(), user.getEmail(), user.getRole());
    }

    @Transactional
    public void register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered");
        }
        String hashedPassword = passwordEncoder.encode(request.getPassword());
        User user = new User(request.getEmail(), hashedPassword, request.getFullName(), request.getRole());
        user.setCompanyName(request.getCompanyName());
        user.setPhone(request.getPhone());
        user = userRepository.save(user);
        Settings settings = new Settings(user);
        settingsRepository.save(settings);
    }

    public JwtResponse refreshToken(String refreshToken) {
        String email = tokenProvider.getEmailFromToken(refreshToken);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Authentication auth = new UsernamePasswordAuthenticationToken(email, null);
        String newToken = tokenProvider.generateToken(auth);
        return new JwtResponse(newToken, user.getId(), user.getEmail(), user.getRole());
    }
}