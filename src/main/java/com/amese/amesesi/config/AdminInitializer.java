package com.amese.amesesi.config;

import com.amese.amesesi.common.enums.Grade;
import com.amese.amesesi.common.enums.Role;
import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.member.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Crée le premier administrateur quand la base n'en contient aucun.
 * Nécessaire car la création de compte n'est plus publique.
 */
@Component
@RequiredArgsConstructor
public class AdminInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminInitializer.class);

    private final MemberRepository memberRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.email}")
    private String email;

    @Value("${app.admin.password}")
    private String password;

    @Value("${app.admin.full-name}")
    private String fullName;

    @Override
    public void run(ApplicationArguments args) {
        if (memberRepository.existsByRole(Role.ADMINISTRATEUR)) {
            return;
        }
        if (email.isBlank() || password.isBlank()) {
            log.warn("Aucun administrateur en base : renseigner APP_ADMIN_EMAIL et APP_ADMIN_PASSWORD");
            return;
        }
        if (memberRepository.existsByEmail(email)) {
            log.warn("Aucun administrateur en base, mais {} est déjà pris par un autre rôle", email);
            return;
        }

        memberRepository.save(Member.builder()
                .fullName(fullName)
                .email(email)
                .password(passwordEncoder.encode(password))
                .grade(Grade.P4)
                .role(Role.ADMINISTRATEUR)
                .build());
        log.info("Compte administrateur initial créé : {}", email);
    }
}