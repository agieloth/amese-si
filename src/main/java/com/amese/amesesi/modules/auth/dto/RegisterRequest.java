package com.amese.amesesi.modules.auth.dto;

import com.amese.amesesi.common.enums.Grade;
import com.amese.amesesi.common.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank
    private String fullName;

    @NotBlank
    @Email
    private String email;

    @NotBlank
    private String password;

    private String filiere;

    @NotNull
    private Grade grade;

    @NotNull
    private Role role;
}