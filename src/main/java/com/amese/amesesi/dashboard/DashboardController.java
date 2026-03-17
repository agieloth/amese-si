package com.amese.amesesi.dashboard;

import com.amese.amesesi.dashboard.dto.MemberDashboardResponse;
import com.amese.amesesi.dashboard.dto.ProjectDashboardResponse;
import com.amese.amesesi.dashboard.dto.RankingDashboardResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/projects")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ProjectDashboardResponse> getProjectDashboard() {
        return ResponseEntity.ok(dashboardService.getProjectDashboard());
    }

    @GetMapping("/members")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MemberDashboardResponse> getMemberDashboard() {
        return ResponseEntity.ok(dashboardService.getMemberDashboard());
    }

    @GetMapping("/rankings")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<RankingDashboardResponse> getRankingDashboard() {
        return ResponseEntity.ok(dashboardService.getRankingDashboard());
    }
}