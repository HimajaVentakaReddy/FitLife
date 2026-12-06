
package com.fitlife.fitlife.controller;

import com.fitlife.fitlife.entity.User;
import com.fitlife.fitlife.service.AuthService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> data) {

        try {
            User user = authService.register(
                    data.get("name"),
                    data.get("email"),
                    data.get("password"),
                    data.get("role")
            );

            return ResponseEntity.ok(Map.of(
                    "message", "Registration successful!",
                    "id", user.getId(),
                    "name", user.getName(),
                    "email", user.getEmail(),
                    "role", user.getRole()
            ));

        } catch (IllegalArgumentException error) {

            return ResponseEntity.badRequest().body(
                    Map.of("message", error.getMessage())
            );
        }
    }

    // LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> data) {

        try {
            User user = authService.login(
                    data.get("email"),
                    data.get("password")
            );

            return ResponseEntity.ok(Map.of(
                    "message", "Login successful!",
                    "id", user.getId(),
                    "name", user.getName(),
                    "email", user.getEmail(),
                    "role", user.getRole()
            ));

        } catch (IllegalArgumentException error) {

            return ResponseEntity.status(401).body(
                    Map.of("message", error.getMessage())
            );
        }
    }
}
