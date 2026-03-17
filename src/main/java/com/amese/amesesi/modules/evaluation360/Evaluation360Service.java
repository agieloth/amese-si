package com.amese.amesesi.modules.evaluation360;

import com.amese.amesesi.common.enums.EvalSource;
import com.amese.amesesi.modules.evaluation360.dto.Evaluation360Request;
import com.amese.amesesi.modules.evaluation360.dto.Evaluation360Response;
import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.member.MemberRepository;
import com.amese.amesesi.modules.project.Project;
import com.amese.amesesi.modules.project.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class Evaluation360Service {

    private final Evaluation360Repository evaluation360Repository;
    private final MemberRepository memberRepository;
    private final ProjectRepository projectRepository;

    public Evaluation360Response createEvaluation(Evaluation360Request request) {
        Member membre = memberRepository.findById(request.getMembreId())
                .orElseThrow(() -> new RuntimeException("Membre non trouvé"));

        Project project = null;
        if (request.getProjectId() != null) {
            project = projectRepository.findById(request.getProjectId())
                    .orElseThrow(() -> new RuntimeException("Projet non trouvé"));
        }

        MemberEvaluation360 evaluation = MemberEvaluation360.builder()
                .membre(membre)
                .project(project)
                .source(request.getSource())
                .technique(request.getTechnique())
                .methodologie(request.getMethodologie())
                .travailEquipe(request.getTravailEquipe())
                .communication(request.getCommunication())
                .delais(request.getDelais())
                .commentaire(request.getCommentaire())
                .build();

        Evaluation360Response response = toResponse(evaluation360Repository.save(evaluation));

        // Recalcule le score global du membre après chaque nouvelle évaluation
        recalculateMemberScore(request.getMembreId());

        return response;
    }

    public void recalculateMemberScore(UUID membreId) {
        Double scoreAuto = evaluation360Repository
                .getAverageScoreByMemberAndSource(membreId, EvalSource.AUTO);
        Double scorePairs = evaluation360Repository
                .getAverageScoreByMemberAndSource(membreId, EvalSource.PAIRS);
        Double scoreChef = evaluation360Repository
                .getAverageScoreByMemberAndSource(membreId, EvalSource.CHEF);
        Double scoreCommanditaire = evaluation360Repository
                .getAverageScoreByMemberAndSource(membreId, EvalSource.COMMANDITAIRE);

        // On calcule uniquement avec les sources disponibles
        double score = 0.0;
        if (scoreAuto != null)         score += scoreAuto * 0.10;
        if (scorePairs != null)        score += scorePairs * 0.35;
        if (scoreChef != null)         score += scoreChef * 0.20;
        if (scoreCommanditaire != null) score += scoreCommanditaire * 0.35;

        Member membre = memberRepository.findById(membreId)
                .orElseThrow(() -> new RuntimeException("Membre non trouvé"));
        membre.setScore360(score);
        memberRepository.save(membre);
    }

    public List<Evaluation360Response> getEvaluationsByMembre(UUID membreId) {
        return evaluation360Repository.findByMembreId(membreId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<Evaluation360Response> getEvaluationsByMembreAndProject(
            UUID membreId, UUID projectId) {
        return evaluation360Repository.findByMembreIdAndProjectId(membreId, projectId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public Evaluation360Response getEvaluationById(UUID id) {
        return toResponse(evaluation360Repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Évaluation 360 non trouvée : " + id)));
    }

    public void deleteEvaluation(UUID id) {
        MemberEvaluation360 eval = evaluation360Repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Évaluation 360 non trouvée : " + id));
        UUID membreId = eval.getMembre().getId();
        evaluation360Repository.deleteById(id);
        recalculateMemberScore(membreId);
    }

    public Evaluation360Response toResponse(MemberEvaluation360 evaluation) {
        return Evaluation360Response.builder()
                .id(evaluation.getId())
                .membreId(evaluation.getMembre().getId())
                .membreName(evaluation.getMembre().getFullName())
                .projectId(evaluation.getProject() != null ? evaluation.getProject().getId() : null)
                .projectTitre(evaluation.getProject() != null ? evaluation.getProject().getTitre() : null)
                .source(evaluation.getSource())
                .technique(evaluation.getTechnique())
                .methodologie(evaluation.getMethodologie())
                .travailEquipe(evaluation.getTravailEquipe())
                .communication(evaluation.getCommunication())
                .delais(evaluation.getDelais())
                .scoreSource(evaluation.getScoreSource())
                .commentaire(evaluation.getCommentaire())
                .build();
    }
}