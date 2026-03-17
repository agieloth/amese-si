package com.amese.amesesi.modules.project;

import com.amese.amesesi.common.enums.Confidentiality;
import com.amese.amesesi.common.enums.ProjectStatus;
import com.amese.amesesi.modules.member.Member;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "projects")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String titre;

    @ManyToOne
    @JoinColumn(name = "porte_par_id")
    private Member portePar;

    @Column(columnDefinition = "TEXT")
    private String contexte;

    @Column(columnDefinition = "TEXT")
    private String objectifs;

    @Column(columnDefinition = "TEXT")
    private String livrables;

    private Double budgetEstime;

    @Enumerated(EnumType.STRING)
    private ProjectStatus statut;

    private Double scoreFinal;

    @Enumerated(EnumType.STRING)
    private Confidentiality confidentialite;

    private LocalDate dateCreation;
}