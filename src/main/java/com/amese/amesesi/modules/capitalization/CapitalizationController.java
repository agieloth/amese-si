package com.amese.amesesi.modules.capitalization;

import com.amese.amesesi.modules.capitalization.dto.CapitalizationRequest;
import com.amese.amesesi.modules.capitalization.dto.CapitalizationResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/capitalizations")
@RequiredArgsConstructor
public class CapitalizationController {

    private final CapitalizationService capitalizationService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMINISTRATEUR', 'CHEF_DE_PROJET')")
    public ResponseEntity<CapitalizationResponse> createCapitalization(
            @Valid @RequestBody CapitalizationRequest request) {
        return ResponseEntity.ok(capitalizationService.createCapitalization(request));
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<CapitalizationResponse>> getAllCapitalizations() {
        return ResponseEntity.ok(capitalizationService.getAllCapitalizations());
    }

    @GetMapping("/project/{projectId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<CapitalizationResponse>> getByProject(
            @PathVariable UUID projectId) {
        return ResponseEntity.ok(capitalizationService.getCapitalizationsByProject(projectId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<CapitalizationResponse> getById(@PathVariable UUID id) {
        return ResponseEntity.ok(capitalizationService.getCapitalizationById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMINISTRATEUR', 'CHEF_DE_PROJET')")
    public ResponseEntity<CapitalizationResponse> updateCapitalization(
            @PathVariable UUID id,
            @RequestBody CapitalizationRequest request) {
        return ResponseEntity.ok(capitalizationService.updateCapitalization(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATEUR')")
    public ResponseEntity<Void> deleteCapitalization(@PathVariable UUID id) {
        capitalizationService.deleteCapitalization(id);
        return ResponseEntity.noContent().build();
    }
}