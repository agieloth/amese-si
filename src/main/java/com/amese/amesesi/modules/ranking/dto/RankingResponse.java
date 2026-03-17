package com.amese.amesesi.modules.ranking.dto;

import com.amese.amesesi.common.enums.RankingStatus;
import lombok.Builder;
import lombok.Data;

import java.util.UUID;

@Data
@Builder
public class RankingResponse {
    private UUID id;
    private UUID projectId;
    private String projectTitre;
    private Double moyenneEvaluations;
    private Integer rang;
    private RankingStatus statutFinal;
}