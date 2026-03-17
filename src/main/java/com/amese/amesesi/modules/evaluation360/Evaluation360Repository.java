package com.amese.amesesi.modules.evaluation360;

import com.amese.amesesi.common.enums.EvalSource;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface Evaluation360Repository extends JpaRepository<MemberEvaluation360, UUID> {
    List<MemberEvaluation360> findByMembreId(UUID membreId);
    List<MemberEvaluation360> findByMembreIdAndProjectId(UUID membreId, UUID projectId);
    Optional<MemberEvaluation360> findByMembreIdAndSource(UUID membreId, EvalSource source);

    @Query("SELECT AVG(e.scoreSource) FROM MemberEvaluation360 e " +
           "WHERE e.membre.id = :membreId AND e.source = :source")
    Double getAverageScoreByMemberAndSource(
            @Param("membreId") UUID membreId,
            @Param("source") EvalSource source);
}