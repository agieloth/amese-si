package com.amese.amesesi.modules.mission;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface MissionRepository extends JpaRepository<Mission, UUID> {
    List<Mission> findByProjectId(UUID projectId);
    List<Mission> findByResponsableId(UUID responsableId);
}