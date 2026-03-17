package com.amese.amesesi.modules.mission.dto;

import com.amese.amesesi.common.enums.MissionStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class MissionResponse {
    private UUID id;
    private UUID projectId;
    private String projectTitre;
    private String titre;
    private String objectif;
    private List<String> taches;
    private UUID responsableId;
    private String responsableName;
    private LocalDate echeance;
    private MissionStatus statut;
    private String commentaires;
    private Double avancement;
}