package com.amese.amesesi.modules.mission;

import com.amese.amesesi.modules.mission.dto.MissionRequest;
import com.amese.amesesi.modules.mission.dto.MissionResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/missions")
@RequiredArgsConstructor
public class MissionController {

    private final MissionService missionService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMINISTRATEUR', 'CHEF_DE_PROJET')")
    public ResponseEntity<MissionResponse> createMission(@Valid @RequestBody MissionRequest request) {
        return ResponseEntity.ok(missionService.createMission(request));
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<MissionResponse>> getAllMissions() {
        return ResponseEntity.ok(missionService.getAllMissions());
    }

    // Récupérer les missions d'un projet spécifique
    @GetMapping("/project/{projectId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<MissionResponse>> getMissionsByProject(@PathVariable UUID projectId) {
        return ResponseEntity.ok(missionService.getMissionsByProject(projectId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MissionResponse> getMissionById(@PathVariable UUID id) {
        return ResponseEntity.ok(missionService.getMissionById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMINISTRATEUR', 'CHEF_DE_PROJET', 'CONSULTANT')")
    public ResponseEntity<MissionResponse> updateMission(
            @PathVariable UUID id,
            @RequestBody MissionRequest request) {
        return ResponseEntity.ok(missionService.updateMission(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATEUR')")
    public ResponseEntity<Void> deleteMission(@PathVariable UUID id) {
        missionService.deleteMission(id);
        return ResponseEntity.noContent().build();
    }
}