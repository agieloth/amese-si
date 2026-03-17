package com.amese.amesesi.modules.project;

import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.member.MemberRepository;
import com.amese.amesesi.modules.project.dto.ProjectRequest;
import com.amese.amesesi.modules.project.dto.ProjectResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final MemberRepository memberRepository;

    public ProjectResponse createProject(ProjectRequest request) {
        Member portePar = null;
        if (request.getPorteParId() != null) {
            portePar = memberRepository.findById(request.getPorteParId())
                    .orElseThrow(() -> new RuntimeException("Membre non trouvé"));
        }

        Project project = Project.builder()
                .titre(request.getTitre())
                .portePar(portePar)
                .contexte(request.getContexte())
                .objectifs(request.getObjectifs())
                .livrables(request.getLivrables())
                .budgetEstime(request.getBudgetEstime())
                .statut(request.getStatut() != null ? request.getStatut() : com.amese.amesesi.common.enums.ProjectStatus.PROPOSE)
                .confidentialite(request.getConfidentialite() != null ? request.getConfidentialite() : com.amese.amesesi.common.enums.Confidentiality.INTERNE)
                .dateCreation(request.getDateCreation() != null ? request.getDateCreation() : LocalDate.now())
                .build();

        return toResponse(projectRepository.save(project));
    }

    public List<ProjectResponse> getAllProjects() {
        return projectRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public ProjectResponse getProjectById(UUID id) {
        return toResponse(projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Projet non trouvé : " + id)));
    }

    public ProjectResponse updateProject(UUID id, ProjectRequest request) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Projet non trouvé : " + id));

        if (request.getTitre() != null) project.setTitre(request.getTitre());
        if (request.getContexte() != null) project.setContexte(request.getContexte());
        if (request.getObjectifs() != null) project.setObjectifs(request.getObjectifs());
        if (request.getLivrables() != null) project.setLivrables(request.getLivrables());
        if (request.getBudgetEstime() != null) project.setBudgetEstime(request.getBudgetEstime());
        if (request.getStatut() != null) project.setStatut(request.getStatut());
        if (request.getConfidentialite() != null) project.setConfidentialite(request.getConfidentialite());

        if (request.getPorteParId() != null) {
            Member portePar = memberRepository.findById(request.getPorteParId())
                    .orElseThrow(() -> new RuntimeException("Membre non trouvé"));
            project.setPortePar(portePar);
        }

        return toResponse(projectRepository.save(project));
    }

    public void deleteProject(UUID id) {
        if (!projectRepository.existsById(id)) {
            throw new RuntimeException("Projet non trouvé : " + id);
        }
        projectRepository.deleteById(id);
    }

    public ProjectResponse toResponse(Project project) {
        return ProjectResponse.builder()
                .id(project.getId())
                .titre(project.getTitre())
                .porteParId(project.getPortePar() != null ? project.getPortePar().getId() : null)
                .porteParName(project.getPortePar() != null ? project.getPortePar().getFullName() : null)
                .contexte(project.getContexte())
                .objectifs(project.getObjectifs())
                .livrables(project.getLivrables())
                .budgetEstime(project.getBudgetEstime())
                .statut(project.getStatut())
                .scoreFinal(project.getScoreFinal())
                .confidentialite(project.getConfidentialite())
                .dateCreation(project.getDateCreation())
                .build();
    }
}