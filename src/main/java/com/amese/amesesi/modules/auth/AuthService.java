package com.amese.amesesi.modules.auth;

import com.amese.amesesi.modules.auth.dto.AuthResponse;
import com.amese.amesesi.modules.auth.dto.LoginRequest;
import com.amese.amesesi.modules.auth.dto.RegisterRequest;
import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.member.MemberRepository;
import com.amese.amesesi.security.jwt.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        if (memberRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email déjà utilisé : " + request.getEmail());
        }

        Member member = Member.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .filiere(request.getFiliere())
                .grade(request.getGrade())
                .role(request.getRole())
                .build();

        memberRepository.save(member);

        String token = jwtUtil.generateToken(member.getEmail(), member.getRole().name());
        return new AuthResponse(token, member.getEmail(), member.getFullName(), member.getRole());
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        Member member = memberRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Membre non trouvé"));

        String token = jwtUtil.generateToken(member.getEmail(), member.getRole().name());
        return new AuthResponse(token, member.getEmail(), member.getFullName(), member.getRole());
    }
}