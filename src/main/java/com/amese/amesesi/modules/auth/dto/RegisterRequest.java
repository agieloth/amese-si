package com.amese.amesesi.modules.auth.dto;

import com.amese.amesesi.common.enums.Grade;
import com.amese.amesesi.common.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank(message = "le nom est obligatoire")
    private String fullName;

    @NotBlank(message = "l'email est obligatoire")
    @Email(message = "l'email n'est pas valide")
    private String email;

    // 72 caractères : limite de BCrypt
    @NotBlank(message = "le mot de passe est obligatoire")
    @Size(min = 8, max = 72, message = "le mot de passe doit contenir entre 8 et 72 caractères")
    private String password;

    private String filiere;

    @NotNull(message = "le grade est obligatoire")
    private Grade grade;

    @NotNull(message = "le rôle est obligatoire")
    private Role role;
}