package com.buildbridge.repository;

import com.buildbridge.entity.Step;
import com.buildbridge.enums.StepStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Repository
public interface StepRepository extends JpaRepository<Step, Long> {
    List<Step> findByProjectIdOrderByStepOrderAsc(Long projectId);
    List<Step> findByProjectIdAndStatus(Long projectId, StepStatus status);
    @Query("SELECT s FROM Step s WHERE s.project.id = :projectId ORDER BY s.stepOrder ASC")
    List<Step> findAllByProjectIdOrdered(@Param("projectId") Long projectId);
    @Modifying
    @Transactional
    @Query("UPDATE Step s SET s.status = :status WHERE s.id = :stepId")
    void updateStepStatus(@Param("stepId") Long stepId, @Param("status") StepStatus status);
    
    // Add this method:
    void deleteByProjectId(Long projectId);
}