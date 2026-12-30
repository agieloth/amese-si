package com.amese.amesesi.modules.auth;

import com.amese.amesesi.modules.auth.dto.AuthResponse;
import com.amese.amesesi.modules.auth.dto.LoginRequest;
import com.amese.amesesi.modules.auth.dto.RegisterRequest;
import com.amese.amesesi.modules.member.dto.MemberResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    // Création d'un compte : réservée à l'administrateur, car elle fixe le rôle
    @PostMapping("/register")
    @PreAuthorize("hasRole('ADMINISTRATEUR')")
    public ResponseEntity<MemberResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(request));
    }
}