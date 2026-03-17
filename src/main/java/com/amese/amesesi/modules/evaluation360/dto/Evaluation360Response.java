package com.amese.amesesi.modules.evaluation360.dto;

import com.amese.amesesi.common.enums.EvalSource;
import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class Evaluation360Response {
    private UUID id;
    private UUID membreId;
    private String membreName;
    private UUID projectId;
    private String projectTitre;
    private EvalSource source;
    private Double technique;
    private Double methodologie;
    private Double travailEquipe;
    private Double communication;
    private Double delais;
    private Double scoreSource;
    private String commentaire;
}