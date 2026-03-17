package com.amese.amesesi.modules.ranking;

import com.amese.amesesi.common.enums.RankingStatus;
import com.amese.amesesi.modules.ranking.dto.RankingResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/rankings")
@RequiredArgsConstructor
public class ProjectRankingController {

    private final ProjectRankingService rankingService;

    // Déclenche le calcul du classement pour un projet
    @PostMapping("/compute/{projectId}")
    @PreAuthorize("hasRole('ADMINISTRATEUR')")
    public ResponseEntity<RankingResponse> computeRanking(@PathVariable UUID projectId) {
        return ResponseEntity.ok(rankingService.computeRankingForProject(projectId));
    }

    // Récupère le classement complet trié par score
    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<RankingResponse>> getAllRankings() {
        return ResponseEntity.ok(rankingService.getAllRankings());
    }

    // Met à jour le statut d'un projet dans le classement
    @PatchMapping("/{rankingId}/status")
    @PreAuthorize("hasRole('ADMINISTRATEUR')")
    public ResponseEntity<RankingResponse> updateStatus(
            @PathVariable UUID rankingId,
            @RequestParam RankingStatus status) {
        return ResponseEntity.ok(rankingService.updateStatus(rankingId, status));
    }
}