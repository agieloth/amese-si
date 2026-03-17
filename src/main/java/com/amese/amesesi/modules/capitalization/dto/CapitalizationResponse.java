package com.amese.amesesi.modules.capitalization.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
public class CapitalizationResponse {
    private UUID id;
    private UUID projectId;
    private String projectTitre;
    private String livrableLien;
    private String leconsApprises;
    private String recommandations;
    private LocalDate date;
}