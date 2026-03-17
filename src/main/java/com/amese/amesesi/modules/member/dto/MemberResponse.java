package com.amese.amesesi.modules.member.dto;

import com.amese.amesesi.common.enums.Grade;
import com.amese.amesesi.common.enums.Role;
import lombok.Builder;
import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
@Builder
public class MemberResponse {
    private UUID id;
    private String fullName;
    private String email;
    private String filiere;
    private Grade grade;
    private Role role;
    private List<String> competencesHard;
    private List<String> competencesSoft;
    private Integer disponibiliteHeures;
    private Double score360;
    private String objectifsDeveloppement;
}