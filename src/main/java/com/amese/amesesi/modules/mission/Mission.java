package com.amese.amesesi.modules.mission;

import com.amese.amesesi.common.enums.MissionStatus;
import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.project.Project;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "missions")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Mission {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @Column(nullable = false)
    private String titre;

    @Column(columnDefinition = "TEXT")
    private String objectif;

    @ElementCollection
    @CollectionTable(name = "mission_tasks", joinColumns = @JoinColumn(name = "mission_id"))
    @Column(name = "task")
    private List<String> taches;

    @ManyToOne
    @JoinColumn(name = "responsable_id")
    private Member responsable;

    private LocalDate echeance;

    @Enumerated(EnumType.STRING)
    private MissionStatus statut;

    @Column(columnDefinition = "TEXT")
    private String commentaires;

    private Double avancement;
}