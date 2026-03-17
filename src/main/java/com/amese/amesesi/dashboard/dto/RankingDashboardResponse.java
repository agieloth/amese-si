package com.amese.amesesi.dashboard.dto;

import com.amese.amesesi.modules.ranking.dto.RankingResponse;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class RankingDashboardResponse {
    private long totalEvaluations;
    private Double globalAverageScore;
    private long selectedProjects;
    private long rejectedProjects;
    private long pendingProjects;
    private List<RankingResponse> topProjects;
}