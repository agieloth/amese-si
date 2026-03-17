package com.amese.amesesi.modules.project.dto;

import com.amese.amesesi.common.enums.Confidentiality;
import com.amese.amesesi.common.enums.ProjectStatus;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
public class ProjectRequest {

    @NotBlank
    private String titre;

    private UUID porteParId;

    private String contexte;
    private String objectifs;
    private String livrables;
    private Double budgetEstime;

    private ProjectStatus statut;
    private Confidentiality confidentialite;
    private LocalDate dateCreation;
}