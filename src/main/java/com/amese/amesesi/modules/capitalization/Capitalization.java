package com.amese.amesesi.modules.capitalization;

import com.amese.amesesi.modules.project.Project;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "capitalizations")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Capitalization {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    private String livrableLien;

    @Column(columnDefinition = "TEXT")
    private String leconsApprises;

    @Column(columnDefinition = "TEXT")
    private String recommandations;

    private LocalDate date;
}