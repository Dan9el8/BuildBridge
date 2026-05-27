package com.buildbridge.repository;

import com.buildbridge.entity.Proposal;
import com.buildbridge.enums.ProposalStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProposalRepository extends JpaRepository<Proposal, Long> {
    List<Proposal> findByContractorId(Long contractorId);
    
    List<Proposal> findByProjectOwnerId(Long ownerId);
    
    List<Proposal> findByProjectIdAndStatus(Long projectId, ProposalStatus status);
    
    @Query("SELECT p FROM Proposal p WHERE p.project.id = :projectId AND p.contractor.id = :contractorId")
    Optional<Proposal> findByProjectIdAndContractorId(@Param("projectId") Long projectId, 
                                                       @Param("contractorId") Long contractorId);
    
    boolean existsByProjectIdAndContractorId(Long projectId, Long contractorId);
}