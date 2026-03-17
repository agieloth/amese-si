package com.amese.amesesi.modules.evaluation360.dto;

import com.amese.amesesi.common.enums.EvalSource;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class Evaluation360Request {

    @NotNull
    private UUID membreId;

    private UUID projectId;

    @NotNull
    private EvalSource source;

    @NotNull @Min(0) @Max(100)
    private Double technique;

    @NotNull @Min(0) @Max(100)
    private Double methodologie;

    @NotNull @Min(0) @Max(100)
    private Double travailEquipe;

    @NotNull @Min(0) @Max(100)
    private Double communication;

    @NotNull @Min(0) @Max(100)
    private Double delais;

    private String commentaire;
}