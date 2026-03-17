package com.amese.amesesi.modules.ranking;

import com.amese.amesesi.common.enums.RankingStatus;
import com.amese.amesesi.modules.project.Project;
import jakarta.persistence.*;
import lombok.*;
import java.util.UUID;

@Entity
@Table(name = "project_rankings")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ProjectRanking {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    private Double moyenneEvaluations;
    private Integer rang;

    @Enumerated(EnumType.STRING)
    private RankingStatus statutFinal;
}