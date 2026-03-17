package com.amese.amesesi.modules.member;

import com.amese.amesesi.common.enums.Grade;
import com.amese.amesesi.common.enums.Role;
import jakarta.persistence.*;
import lombok.*;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "members")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Member {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String fullName;

    private String filiere;

    @Enumerated(EnumType.STRING)
    private Grade grade;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    private Role role;

    @ElementCollection
    @CollectionTable(name = "member_hard_skills", joinColumns = @JoinColumn(name = "member_id"))
    @Column(name = "skill")
    private List<String> competencesHard;

    @ElementCollection
    @CollectionTable(name = "member_soft_skills", joinColumns = @JoinColumn(name = "member_id"))
    @Column(name = "skill")
    private List<String> competencesSoft;

    private Integer disponibiliteHeures;

    private Double score360;

    @Column(columnDefinition = "TEXT")
    private String objectifsDeveloppement;
}