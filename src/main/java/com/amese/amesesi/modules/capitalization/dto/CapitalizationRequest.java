package com.amese.amesesi.modules.capitalization.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class CapitalizationRequest {

    @NotNull
    private UUID projectId;

    private String livrableLien;

    private String leconsApprises;

    private String recommandations;
}