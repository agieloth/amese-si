package com.amese.amesesi.modules.evaluation.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class ProjectEvaluationRequest {

    @NotNull
    private UUID projectId;

    @NotNull
    private UUID evaluateurId;

    @NotNull @Min(0) @Max(100)
    private Double critereApprentissage;

    @NotNull @Min(0) @Max(100)
    private Double critereFaisabilite;

    @NotNull @Min(0) @Max(100)
    private Double critereImpact;

    @NotNull @Min(0) @Max(100)
    private Double critereInnovation;

    @NotNull @Min(0) @Max(100)
    private Double critereRessources;

    private String commentaire;
}