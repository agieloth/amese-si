package com.amese.amesesi.modules.project.dto;

import com.amese.amesesi.common.enums.Confidentiality;
import com.amese.amesesi.common.enums.ProjectStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
public class ProjectResponse {
    private UUID id;
    private String titre;
    private String porteParName;
    private UUID porteParId;
    private String contexte;
    private String objectifs;
    private String livrables;
    private Double budgetEstime;
    private ProjectStatus statut;
    private Double scoreFinal;
    private Confidentiality confidentialite;
    private LocalDate dateCreation;
}