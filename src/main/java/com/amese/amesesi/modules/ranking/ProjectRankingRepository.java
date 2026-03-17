package com.amese.amesesi.modules.ranking;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ProjectRankingRepository extends JpaRepository<ProjectRanking, UUID> {
    Optional<ProjectRanking> findByProjectId(UUID projectId);

    @Query("SELECT r FROM ProjectRanking r ORDER BY r.moyenneEvaluations DESC")
    List<ProjectRanking> findAllOrderByScore();
}