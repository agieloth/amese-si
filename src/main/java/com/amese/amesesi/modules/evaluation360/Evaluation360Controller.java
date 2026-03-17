package com.amese.amesesi.modules.evaluation360;

import com.amese.amesesi.modules.evaluation360.dto.Evaluation360Request;
import com.amese.amesesi.modules.evaluation360.dto.Evaluation360Response;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/evaluations360")
@RequiredArgsConstructor
public class Evaluation360Controller {

    private final Evaluation360Service evaluation360Service;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMINISTRATEUR', 'CHEF_DE_PROJET', 'EVALUATEUR', 'COMMANDITAIRE')")
    public ResponseEntity<Evaluation360Response> createEvaluation(
            @Valid @RequestBody Evaluation360Request request) {
        return ResponseEntity.ok(evaluation360Service.createEvaluation(request));
    }

    @GetMapping("/membre/{membreId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<Evaluation360Response>> getByMembre(@PathVariable UUID membreId) {
        return ResponseEntity.ok(evaluation360Service.getEvaluationsByMembre(membreId));
    }

    @GetMapping("/membre/{membreId}/project/{projectId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<Evaluation360Response>> getByMembreAndProject(
            @PathVariable UUID membreId,
            @PathVariable UUID projectId) {
        return ResponseEntity.ok(
                evaluation360Service.getEvaluationsByMembreAndProject(membreId, projectId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Evaluation360Response> getById(@PathVariable UUID id) {
        return ResponseEntity.ok(evaluation360Service.getEvaluationById(id));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATEUR')")
    public ResponseEntity<Void> deleteEvaluation(@PathVariable UUID id) {
        evaluation360Service.deleteEvaluation(id);
        return ResponseEntity.noContent().build();
    }
}