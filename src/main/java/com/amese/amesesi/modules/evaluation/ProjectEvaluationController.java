package com.amese.amesesi.modules.evaluation;

import com.amese.amesesi.modules.evaluation.dto.ProjectEvaluationRequest;
import com.amese.amesesi.modules.evaluation.dto.ProjectEvaluationResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/evaluations")
@RequiredArgsConstructor
public class ProjectEvaluationController {

    private final ProjectEvaluationService evaluationService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMINISTRATEUR', 'EVALUATEUR')")
    public ResponseEntity<ProjectEvaluationResponse> createEvaluation(
            @Valid @RequestBody ProjectEvaluationRequest request) {
        return ResponseEntity.ok(evaluationService.createEvaluation(request));
    }

    @GetMapping("/project/{projectId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<ProjectEvaluationResponse>> getEvaluationsByProject(
            @PathVariable UUID projectId) {
        return ResponseEntity.ok(evaluationService.getEvaluationsByProject(projectId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ProjectEvaluationResponse> getEvaluationById(@PathVariable UUID id) {
        return ResponseEntity.ok(evaluationService.getEvaluationById(id));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMINISTRATEUR')")
    public ResponseEntity<Void> deleteEvaluation(@PathVariable UUID id) {
        evaluationService.deleteEvaluation(id);
        return ResponseEntity.noContent().build();
    }
}