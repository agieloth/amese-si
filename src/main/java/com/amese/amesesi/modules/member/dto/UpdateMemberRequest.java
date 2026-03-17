package com.amese.amesesi.modules.member.dto;

import com.amese.amesesi.common.enums.Grade;
import com.amese.amesesi.common.enums.Role;
import lombok.Data;

import java.util.List;

@Data
public class UpdateMemberRequest {
    private String fullName;
    private String filiere;
    private Grade grade;
    private List<String> competencesHard;
    private List<String> competencesSoft;
    private Integer disponibiliteHeures;
    private String objectifsDeveloppement;
    private Role role;
}