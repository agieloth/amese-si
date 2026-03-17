package com.amese.amesesi.modules.evaluation360;

import com.amese.amesesi.common.enums.EvalSource;
import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.project.Project;
import jakarta.persistence.*;
import lombok.*;
import java.util.UUID;

@Entity
@Table(name = "member_evaluations_360")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MemberEvaluation360 {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "membre_id", nullable = false)
    private Member membre;

    @ManyToOne
    @JoinColumn(name = "project_id")
    private Project project;

    @Enumerated(EnumType.STRING)
    private EvalSource source;

    private Double technique;
    private Double methodologie;
    private Double travailEquipe;
    private Double communication;
    private Double delais;

    @Column(columnDefinition = "TEXT")
    private String commentaire;

    private Double scoreSource;

    @PrePersist
    @PreUpdate
    public void calculateScore() {
        if (technique != null && methodologie != null && travailEquipe != null
            && communication != null && delais != null) {
            this.scoreSource = (technique * 0.30)
                             + (methodologie * 0.25)
                             + (travailEquipe * 0.20)
                             + (communication * 0.15)
                             + (delais * 0.10);
        }
    }
}