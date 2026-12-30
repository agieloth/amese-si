package com.amese.amesesi.modules.auth;

import com.amese.amesesi.common.exception.ConflictException;
import com.amese.amesesi.common.exception.ResourceNotFoundException;
import com.amese.amesesi.modules.auth.dto.AuthResponse;
import com.amese.amesesi.modules.auth.dto.LoginRequest;
import com.amese.amesesi.modules.auth.dto.RegisterRequest;
import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.member.MemberRepository;
import com.amese.amesesi.modules.member.MemberService;
import com.amese.amesesi.modules.member.dto.MemberResponse;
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
    private final MemberService memberService;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    /** Crée un membre. Ne renvoie pas de jeton : l'admin n'a pas à se connecter à sa place. */
    public MemberResponse register(RegisterRequest request) {
        if (memberRepository.existsByEmail(request.getEmail())) {
            throw new ConflictException("Email déjà utilisé : " + request.getEmail());
        }

        Member member = Member.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .filiere(request.getFiliere())
                .grade(request.getGrade())
                .role(request.getRole())
                .build();

        return memberService.toResponse(memberRepository.save(member));
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        Member member = memberRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Membre non trouvé"));

        String token = jwtUtil.generateToken(member.getEmail(), member.getRole().name());
        return new AuthResponse(token, member.getEmail(), member.getFullName(), member.getRole());
    }
}