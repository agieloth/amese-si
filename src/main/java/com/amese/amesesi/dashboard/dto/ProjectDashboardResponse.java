package com.amese.amesesi.dashboard.dto;

import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Data
@Builder
public class ProjectDashboardResponse {
    private long totalProjects;
    private long activeProjects;
    private long completedProjects;
    private long archivedProjects;
    private Double averageScore;
    private Map<String, Long> projectsByStatus;
    private Map<String, Long> projectsByConfidentiality;
}