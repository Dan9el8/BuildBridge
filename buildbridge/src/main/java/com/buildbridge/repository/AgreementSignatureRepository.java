package com.buildbridge.repository;

import com.buildbridge.entity.AgreementSignature;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AgreementSignatureRepository extends JpaRepository<AgreementSignature, Long> {
    List<AgreementSignature> findByProjectId(Long projectId);
    
    Optional<AgreementSignature> findByProjectIdAndUserId(Long projectId, Long userId);
    
    @Query("SELECT COUNT(a) > 0 FROM AgreementSignature a WHERE a.project.id = :projectId AND a.user.id = :userId")
    boolean existsByProjectIdAndUserId(@Param("projectId") Long projectId, @Param("userId") Long userId);
    
    @Query("SELECT COUNT(a) FROM AgreementSignature a WHERE a.project.id = :projectId")
    int countSignaturesByProjectId(@Param("projectId") Long projectId);
}