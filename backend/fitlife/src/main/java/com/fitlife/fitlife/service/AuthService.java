
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.User;
import com.fitlife.fitlife.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // REGISTER
    public User register(String name, String email, String password) {
        return register(name, email, password, "MEMBER");
    }

    // REGISTER WITH ROLE VALIDATION
    public User register(String name, String email,
                         String password, String role) {

        if (name == null || name.isBlank()) {
            throw new RuntimeException("Name is required");
        }

        if (email == null || email.isBlank()) {
            throw new RuntimeException("Email is required");
        }

        if (password == null || password.length() < 6) {
            throw new RuntimeException(
                    "Password must contain at least 6 characters");
        }

        // Public registration is only for members.
        if (role != null && !role.isBlank()
                && !role.equalsIgnoreCase("MEMBER")) {
            throw new RuntimeException(
                    "Admin accounts must be created by an administrator");
        }

        String cleanEmail = email.trim().toLowerCase();

        if (userRepository.existsByEmail(cleanEmail)) {
            throw new RuntimeException("Email already registered");
        }

        User user = new User();

        user.setName(name.trim());
        user.setEmail(cleanEmail);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole("MEMBER");

        return userRepository.save(user);
    }

    // LOGIN
    public User login(String email, String password) {

        if (email == null || email.isBlank()
                || password == null || password.isBlank()) {
            throw new RuntimeException(
                    "Email and password are required");
        }

        String cleanEmail = email.trim().toLowerCase();

        User user = userRepository.findByEmail(cleanEmail)
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        if (user.getRole() == null || user.getRole().isBlank()) {
            user.setRole("MEMBER");
            user = userRepository.save(user);
        }

        return user;
    }
}
