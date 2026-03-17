package com.amese.amesesi.modules.evaluation;

import com.amese.amesesi.modules.evaluation.dto.ProjectEvaluationRequest;
import com.amese.amesesi.modules.evaluation.dto.ProjectEvaluationResponse;
import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.member.MemberRepository;
import com.amese.amesesi.modules.project.Project;
import com.amese.amesesi.modules.project.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjectEvaluationService {

    private final ProjectEvaluationRepository evaluationRepository;
    private final ProjectRepository projectRepository;
    private final MemberRepository memberRepository;

    public ProjectEvaluationResponse createEvaluation(ProjectEvaluationRequest request) {
        if (evaluationRepository.existsByProjectIdAndEvaluateurId(
                request.getProjectId(), request.getEvaluateurId())) {
            throw new RuntimeException("Cet évaluateur a déjà noté ce projet");
        }

        Project project = projectRepository.findById(request.getProjectId())
                .orElseThrow(() -> new RuntimeException("Projet non trouvé"));

        Member evaluateur = memberRepository.findById(request.getEvaluateurId())
                .orElseThrow(() -> new RuntimeException("Évaluateur non trouvé"));

        ProjectEvaluation evaluation = ProjectEvaluation.builder()
                .project(project)
                .evaluateur(evaluateur)
                .critereApprentissage(request.getCritereApprentissage())
                .critereFaisabilite(request.getCritereFaisabilite())
                .critereImpact(request.getCritereImpact())
                .critereInnovation(request.getCritereInnovation())
                .critereRessources(request.getCritereRessources())
                .commentaire(request.getCommentaire())
                .date(LocalDate.now())
                .build();

        return toResponse(evaluationRepository.save(evaluation));
    }

    public List<ProjectEvaluationResponse> getEvaluationsByProject(UUID projectId) {
        return evaluationRepository.findByProjectId(projectId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public ProjectEvaluationResponse getEvaluationById(UUID id) {
        return toResponse(evaluationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Évaluation non trouvée : " + id)));
    }

    public void deleteEvaluation(UUID id) {
        if (!evaluationRepository.existsById(id)) {
            throw new RuntimeException("Évaluation non trouvée : " + id);
        }
        evaluationRepository.deleteById(id);
    }

    public ProjectEvaluationResponse toResponse(ProjectEvaluation evaluation) {
        return ProjectEvaluationResponse.builder()
                .id(evaluation.getId())
                .projectId(evaluation.getProject().getId())
                .projectTitre(evaluation.getProject().getTitre())
                .evaluateurId(evaluation.getEvaluateur().getId())
                .evaluateurName(evaluation.getEvaluateur().getFullName())
                .critereApprentissage(evaluation.getCritereApprentissage())
                .critereFaisabilite(evaluation.getCritereFaisabilite())
                .critereImpact(evaluation.getCritereImpact())
                .critereInnovation(evaluation.getCritereInnovation())
                .critereRessources(evaluation.getCritereRessources())
                .scoreTotal(evaluation.getScoreTotal())
                .commentaire(evaluation.getCommentaire())
                .date(evaluation.getDate())
                .build();
    }
}