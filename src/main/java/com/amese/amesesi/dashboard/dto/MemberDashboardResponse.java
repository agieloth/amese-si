package com.amese.amesesi.dashboard.dto;

import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Data
@Builder
public class MemberDashboardResponse {
    private long totalMembers;
    private Map<String, Long> membersByGrade;
    private Map<String, Long> membersByRole;
    private Double averageScore360;
    private long membersWithScore;
}