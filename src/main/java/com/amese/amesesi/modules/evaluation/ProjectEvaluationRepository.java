package com.amese.amesesi.modules.evaluation;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface ProjectEvaluationRepository extends JpaRepository<ProjectEvaluation, UUID> {
    List<ProjectEvaluation> findByProjectId(UUID projectId);
    List<ProjectEvaluation> findByEvaluateurId(UUID evaluateurId);
    boolean existsByProjectIdAndEvaluateurId(UUID projectId, UUID evaluateurId);

    @Query("SELECT AVG(e.scoreTotal) FROM ProjectEvaluation e WHERE e.project.id = :projectId")
    Double getAverageScoreByProject(@Param("projectId") UUID projectId);
}