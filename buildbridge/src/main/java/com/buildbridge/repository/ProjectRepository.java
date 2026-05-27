package com.buildbridge.repository;

import com.buildbridge.entity.Project;
import com.buildbridge.enums.ProjectStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {

    // Find projects by owner (for project owners)
    List<Project> findByOwnerId(Long ownerId);

    // Find projects by status (e.g., OPEN, DRAFT, IN_PROGRESS)
    List<Project> findByStatus(ProjectStatus status);

    // Derived query: find a project by both id and status (used for open project validation)
    Optional<Project> findByIdAndStatus(Long id, ProjectStatus status);
}