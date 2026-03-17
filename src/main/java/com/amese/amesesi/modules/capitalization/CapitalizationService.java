package com.amese.amesesi.modules.capitalization;

import com.amese.amesesi.modules.capitalization.dto.CapitalizationRequest;
import com.amese.amesesi.modules.capitalization.dto.CapitalizationResponse;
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
public class CapitalizationService {

    private final CapitalizationRepository capitalizationRepository;
    private final ProjectRepository projectRepository;

    public CapitalizationResponse createCapitalization(CapitalizationRequest request) {
        Project project = projectRepository.findById(request.getProjectId())
                .orElseThrow(() -> new RuntimeException("Projet non trouvé"));

        Capitalization capitalization = Capitalization.builder()
                .project(project)
                .livrableLien(request.getLivrableLien())
                .leconsApprises(request.getLeconsApprises())
                .recommandations(request.getRecommandations())
                .date(LocalDate.now())
                .build();

        return toResponse(capitalizationRepository.save(capitalization));
    }

    public List<CapitalizationResponse> getAllCapitalizations() {
        return capitalizationRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<CapitalizationResponse> getCapitalizationsByProject(UUID projectId) {
        return capitalizationRepository.findByProjectId(projectId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public CapitalizationResponse getCapitalizationById(UUID id) {
        return toResponse(capitalizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Capitalisation non trouvée : " + id)));
    }

    public CapitalizationResponse updateCapitalization(UUID id, CapitalizationRequest request) {
        Capitalization capitalization = capitalizationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Capitalisation non trouvée : " + id));

        if (request.getLivrableLien() != null)
            capitalization.setLivrableLien(request.getLivrableLien());
        if (request.getLeconsApprises() != null)
            capitalization.setLeconsApprises(request.getLeconsApprises());
        if (request.getRecommandations() != null)
            capitalization.setRecommandations(request.getRecommandations());

        return toResponse(capitalizationRepository.save(capitalization));
    }

    public void deleteCapitalization(UUID id) {
        if (!capitalizationRepository.existsById(id)) {
            throw new RuntimeException("Capitalisation non trouvée : " + id);
        }
        capitalizationRepository.deleteById(id);
    }

    public CapitalizationResponse toResponse(Capitalization capitalization) {
        return CapitalizationResponse.builder()
                .id(capitalization.getId())
                .projectId(capitalization.getProject().getId())
                .projectTitre(capitalization.getProject().getTitre())
                .livrableLien(capitalization.getLivrableLien())
                .leconsApprises(capitalization.getLeconsApprises())
                .recommandations(capitalization.getRecommandations())
                .date(capitalization.getDate())
                .build();
    }
}