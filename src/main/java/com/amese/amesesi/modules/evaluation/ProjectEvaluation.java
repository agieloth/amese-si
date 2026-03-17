package com.amese.amesesi.modules.evaluation;

import com.amese.amesesi.modules.member.Member;
import com.amese.amesesi.modules.project.Project;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "project_evaluations")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ProjectEvaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @ManyToOne
    @JoinColumn(name = "evaluateur_id", nullable = false)
    private Member evaluateur;

    private Double critereApprentissage;
    private Double critereFaisabilite;
    private Double critereImpact;
    private Double critereInnovation;
    private Double critereRessources;

    private Double scoreTotal;

    @Column(columnDefinition = "TEXT")
    private String commentaire;

    private LocalDate date;

    @PrePersist
    @PreUpdate
    public void calculateScore() {
        if (critereApprentissage != null && critereFaisabilite != null &&
            critereImpact != null && critereInnovation != null && critereRessources != null) {
            this.scoreTotal = (critereApprentissage * 0.25)
                            + (critereFaisabilite * 0.25)
                            + (critereImpact * 0.30)
                            + (critereInnovation * 0.10)
                            + (critereRessources * 0.10);
        }
    }
}