package com.amese.amesesi.dashboard;

import com.amese.amesesi.common.enums.ProjectStatus;
import com.amese.amesesi.common.enums.RankingStatus;
import com.amese.amesesi.dashboard.dto.MemberDashboardResponse;
import com.amese.amesesi.dashboard.dto.ProjectDashboardResponse;
import com.amese.amesesi.dashboard.dto.RankingDashboardResponse;
import com.amese.amesesi.modules.evaluation.ProjectEvaluationRepository;
import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.member.MemberRepository;
import com.amese.amesesi.modules.project.Project;
import com.amese.amesesi.modules.project.ProjectRepository;
import com.amese.amesesi.modules.ranking.ProjectRankingRepository;
import com.amese.amesesi.modules.ranking.ProjectRankingService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ProjectRepository projectRepository;
    private final MemberRepository memberRepository;
    private final ProjectEvaluationRepository evaluationRepository;
    private final ProjectRankingRepository rankingRepository;
    private final ProjectRankingService rankingService;

    public ProjectDashboardResponse getProjectDashboard() {
        List<Project> allProjects = projectRepository.findAll();

        Map<String, Long> byStatus = allProjects.stream()
                .collect(Collectors.groupingBy(
                        p -> p.getStatut().name(),
                        Collectors.counting()));

        Map<String, Long> byConfidentiality = allProjects.stream()
                .collect(Collectors.groupingBy(
                        p -> p.getConfidentialite().name(),
                        Collectors.counting()));

        Double averageScore = evaluationRepository.findAll()
                .stream()
                .filter(e -> e.getScoreTotal() != null)
                .mapToDouble(e -> e.getScoreTotal())
                .average()
                .orElse(0.0);

        return ProjectDashboardResponse.builder()
                .totalProjects(allProjects.size())
                .activeProjects(allProjects.stream()
                        .filter(p -> p.getStatut() == ProjectStatus.EN_COURS).count())
                .completedProjects(allProjects.stream()
                        .filter(p -> p.getStatut() == ProjectStatus.TERMINE).count())
                .archivedProjects(allProjects.stream()
                        .filter(p -> p.getStatut() == ProjectStatus.ARCHIVE).count())
                .averageScore(Math.round(averageScore * 100.0) / 100.0)
                .projectsByStatus(byStatus)
                .projectsByConfidentiality(byConfidentiality)
                .build();
    }

    public MemberDashboardResponse getMemberDashboard() {
        List<Member> allMembers = memberRepository.findAll();

        Map<String, Long> byGrade = allMembers.stream()
                .collect(Collectors.groupingBy(
                        m -> m.getGrade().name(),
                        Collectors.counting()));

        Map<String, Long> byRole = allMembers.stream()
                .collect(Collectors.groupingBy(
                        m -> m.getRole().name(),
                        Collectors.counting()));

        Double averageScore360 = allMembers.stream()
                .filter(m -> m.getScore360() != null)
                .mapToDouble(Member::getScore360)
                .average()
                .orElse(0.0);

        long membersWithScore = allMembers.stream()
                .filter(m -> m.getScore360() != null && m.getScore360() > 0)
                .count();

        return MemberDashboardResponse.builder()
                .totalMembers(allMembers.size())
                .membersByGrade(byGrade)
                .membersByRole(byRole)
                .averageScore360(Math.round(averageScore360 * 100.0) / 100.0)
                .membersWithScore(membersWithScore)
                .build();
    }

    public RankingDashboardResponse getRankingDashboard() {
        var allRankings = rankingRepository.findAllOrderByScore();

        Double globalAverage = allRankings.stream()
                .filter(r -> r.getMoyenneEvaluations() != null)
                .mapToDouble(r -> r.getMoyenneEvaluations())
                .average()
                .orElse(0.0);

        long totalEvaluations = evaluationRepository.count();

        // Top 5 projets
        var topProjects = allRankings.stream()
                .limit(5)
                .map(rankingService::toResponse)
                .collect(Collectors.toList());

        return RankingDashboardResponse.builder()
                .totalEvaluations(totalEvaluations)
                .globalAverageScore(Math.round(globalAverage * 100.0) / 100.0)
                .selectedProjects(allRankings.stream()
                        .filter(r -> r.getStatutFinal() == RankingStatus.SELECTIONNE).count())
                .rejectedProjects(allRankings.stream()
                        .filter(r -> r.getStatutFinal() == RankingStatus.REJETE).count())
                .pendingProjects(allRankings.stream()
                        .filter(r -> r.getStatutFinal() == RankingStatus.EN_ATTENTE).count())
                .topProjects(topProjects)
                .build();
    }
}