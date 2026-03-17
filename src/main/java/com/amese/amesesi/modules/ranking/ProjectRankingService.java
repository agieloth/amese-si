package com.amese.amesesi.modules.ranking;

import com.amese.amesesi.common.enums.RankingStatus;
import com.amese.amesesi.modules.evaluation.ProjectEvaluationRepository;
import com.amese.amesesi.modules.project.Project;
import com.amese.amesesi.modules.project.ProjectRepository;
import com.amese.amesesi.modules.ranking.dto.RankingResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjectRankingService {

    private final ProjectRankingRepository rankingRepository;
    private final ProjectRepository projectRepository;
    private final ProjectEvaluationRepository evaluationRepository;

    // Calcule ou met à jour le classement d'un projet spécifique
    public RankingResponse computeRankingForProject(UUID projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new RuntimeException("Projet non trouvé"));

        Double moyenne = evaluationRepository.getAverageScoreByProject(projectId);
        if (moyenne == null) {
            throw new RuntimeException("Aucune évaluation trouvée pour ce projet");
        }

        ProjectRanking ranking = rankingRepository.findByProjectId(projectId)
                .orElse(ProjectRanking.builder().project(project).build());

        ranking.setMoyenneEvaluations(moyenne);
        ranking.setStatutFinal(RankingStatus.EN_ATTENTE);

        rankingRepository.save(ranking);

        // Recalcule les rangs de tous les projets
        recalculateAllRanks();

        return toResponse(rankingRepository.findByProjectId(projectId).get());
    }

    // Recalcule les rangs de tous les projets par ordre décroissant de score
    public void recalculateAllRanks() {
        List<ProjectRanking> rankings = rankingRepository.findAllOrderByScore();
        AtomicInteger rank = new AtomicInteger(1);
        rankings.forEach(r -> r.setRang(rank.getAndIncrement()));
        rankingRepository.saveAll(rankings);
    }

    // Récupère le classement complet
    public List<RankingResponse> getAllRankings() {
        return rankingRepository.findAllOrderByScore()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // Met à jour le statut final d'un projet (Sélectionné / Rejeté / En attente)
    public RankingResponse updateStatus(UUID rankingId, RankingStatus status) {
        ProjectRanking ranking = rankingRepository.findById(rankingId)
                .orElseThrow(() -> new RuntimeException("Classement non trouvé"));
        ranking.setStatutFinal(status);
        return toResponse(rankingRepository.save(ranking));
    }

    public RankingResponse toResponse(ProjectRanking ranking) {
        return RankingResponse.builder()
                .id(ranking.getId())
                .projectId(ranking.getProject().getId())
                .projectTitre(ranking.getProject().getTitre())
                .moyenneEvaluations(ranking.getMoyenneEvaluations())
                .rang(ranking.getRang())
                .statutFinal(ranking.getStatutFinal())
                .build();
    }
}