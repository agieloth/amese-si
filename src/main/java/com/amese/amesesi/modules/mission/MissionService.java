package com.amese.amesesi.modules.mission;

import com.amese.amesesi.common.enums.MissionStatus;
import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.member.MemberRepository;
import com.amese.amesesi.modules.mission.dto.MissionRequest;
import com.amese.amesesi.modules.mission.dto.MissionResponse;
import com.amese.amesesi.modules.project.Project;
import com.amese.amesesi.modules.project.ProjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MissionService {

    private final MissionRepository missionRepository;
    private final ProjectRepository projectRepository;
    private final MemberRepository memberRepository;

    public MissionResponse createMission(MissionRequest request) {
        Project project = projectRepository.findById(request.getProjectId())
                .orElseThrow(() -> new RuntimeException("Projet non trouvé"));

        Member responsable = null;
        if (request.getResponsableId() != null) {
            responsable = memberRepository.findById(request.getResponsableId())
                    .orElseThrow(() -> new RuntimeException("Membre non trouvé"));
        }

        Mission mission = Mission.builder()
                .project(project)
                .titre(request.getTitre())
                .objectif(request.getObjectif())
                .taches(request.getTaches())
                .responsable(responsable)
                .echeance(request.getEcheance())
                .statut(request.getStatut() != null ? request.getStatut() : MissionStatus.A_FAIRE)
                .commentaires(request.getCommentaires())
                .avancement(0.0)
                .build();

        return toResponse(missionRepository.save(mission));
    }

    public List<MissionResponse> getAllMissions() {
        return missionRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public List<MissionResponse> getMissionsByProject(UUID projectId) {
        return missionRepository.findByProjectId(projectId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public MissionResponse getMissionById(UUID id) {
        return toResponse(missionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mission non trouvée : " + id)));
    }

    public MissionResponse updateMission(UUID id, MissionRequest request) {
        Mission mission = missionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mission non trouvée : " + id));

        if (request.getTitre() != null) mission.setTitre(request.getTitre());
        if (request.getObjectif() != null) mission.setObjectif(request.getObjectif());
        if (request.getTaches() != null) mission.setTaches(request.getTaches());
        if (request.getEcheance() != null) mission.setEcheance(request.getEcheance());
        if (request.getCommentaires() != null) mission.setCommentaires(request.getCommentaires());

        if (request.getStatut() != null) {
            mission.setStatut(request.getStatut());
            // Calcul automatique de l'avancement selon le statut
            switch (request.getStatut()) {
                case A_FAIRE -> mission.setAvancement(0.0);
                case EN_COURS -> mission.setAvancement(50.0);
                case TERMINE -> mission.setAvancement(100.0);
            }
        }

        if (request.getResponsableId() != null) {
            Member responsable = memberRepository.findById(request.getResponsableId())
                    .orElseThrow(() -> new RuntimeException("Membre non trouvé"));
            mission.setResponsable(responsable);
        }

        return toResponse(missionRepository.save(mission));
    }

    public void deleteMission(UUID id) {
        if (!missionRepository.existsById(id)) {
            throw new RuntimeException("Mission non trouvée : " + id);
        }
        missionRepository.deleteById(id);
    }

    public MissionResponse toResponse(Mission mission) {
        return MissionResponse.builder()
                .id(mission.getId())
                .projectId(mission.getProject().getId())
                .projectTitre(mission.getProject().getTitre())
                .titre(mission.getTitre())
                .objectif(mission.getObjectif())
                .taches(mission.getTaches())
                .responsableId(mission.getResponsable() != null ? mission.getResponsable().getId() : null)
                .responsableName(mission.getResponsable() != null ? mission.getResponsable().getFullName() : null)
                .echeance(mission.getEcheance())
                .statut(mission.getStatut())
                .commentaires(mission.getCommentaires())
                .avancement(mission.getAvancement())
                .build();
    }
}