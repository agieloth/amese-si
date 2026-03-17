package com.amese.amesesi.modules.mission.dto;

import com.amese.amesesi.common.enums.MissionStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Data
public class MissionRequest {

    @NotNull
    private UUID projectId;

    @NotBlank
    private String titre;

    private String objectif;
    private List<String> taches;
    private UUID responsableId;
    private LocalDate echeance;
    private MissionStatus statut;
    private String commentaires;
}