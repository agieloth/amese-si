package com.amese.amesesi.modules.evaluation.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
public class ProjectEvaluationResponse {
    private UUID id;
    private UUID projectId;
    private String projectTitre;
    private UUID evaluateurId;
    private String evaluateurName;
    private Double critereApprentissage;
    private Double critereFaisabilite;
    private Double critereImpact;
    private Double critereInnovation;
    private Double critereRessources;
    private Double scoreTotal;
    private String commentaire;
    private LocalDate date;
}