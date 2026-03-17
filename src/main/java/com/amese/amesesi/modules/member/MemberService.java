package com.amese.amesesi.modules.member;

import com.amese.amesesi.modules.member.dto.MemberResponse;
import com.amese.amesesi.modules.member.dto.UpdateMemberRequest;
import com.amese.amesesi.common.enums.Role;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MemberService {

    private final MemberRepository memberRepository;

    public List<MemberResponse> getAllMembers() {
        return memberRepository.findAll()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    public MemberResponse getMemberById(UUID id) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Membre non trouvé : " + id));
        return toResponse(member);
    }

    public MemberResponse updateMember(UUID id, UpdateMemberRequest request) {
        Member member = memberRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Membre non trouvé : " + id));

        if (request.getFullName() != null) member.setFullName(request.getFullName());
        if (request.getFiliere() != null) member.setFiliere(request.getFiliere());
        if (request.getGrade() != null) member.setGrade(request.getGrade());
        if (request.getCompetencesHard() != null) member.setCompetencesHard(request.getCompetencesHard());
        if (request.getCompetencesSoft() != null) member.setCompetencesSoft(request.getCompetencesSoft());
        if (request.getDisponibiliteHeures() != null) member.setDisponibiliteHeures(request.getDisponibiliteHeures());
        if (request.getObjectifsDeveloppement() != null) member.setObjectifsDeveloppement(request.getObjectifsDeveloppement());
        if (request.getRole() != null) member.setRole(request.getRole());
        
        return toResponse(memberRepository.save(member));
    }

    public void deleteMember(UUID id) {
        if (!memberRepository.existsById(id)) {
            throw new RuntimeException("Membre non trouvé : " + id);
        }
        memberRepository.deleteById(id);
    }

    public MemberResponse toResponse(Member member) {
        return MemberResponse.builder()
                .id(member.getId())
                .fullName(member.getFullName())
                .email(member.getEmail())
                .filiere(member.getFiliere())
                .grade(member.getGrade())
                .role(member.getRole())
                .competencesHard(member.getCompetencesHard())
                .competencesSoft(member.getCompetencesSoft())
                .disponibiliteHeures(member.getDisponibiliteHeures())
                .score360(member.getScore360())
                .objectifsDeveloppement(member.getObjectifsDeveloppement())
                .build();
    }
}