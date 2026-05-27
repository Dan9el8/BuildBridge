package com.buildbridge.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "agreement_signatures")
public class AgreementSignature {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;   // the party who signed

    @Column(columnDefinition = "BYTEA")
    private byte[] signatureImageData;   // signature image stored as bytes

    private String signerName;
    private String ipAddress;

    @CreationTimestamp
    private LocalDateTime signedAt;

    // Constructors
    public AgreementSignature() {}

    public AgreementSignature(Project project, User user, byte[] signatureImageData, String signerName, String ipAddress) {
        this.project = project;
        this.user = user;
        this.signatureImageData = signatureImageData;
        this.signerName = signerName;
        this.ipAddress = ipAddress;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Project getProject() { return project; }
    public void setProject(Project project) { this.project = project; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public byte[] getSignatureImageData() { return signatureImageData; }
    public void setSignatureImageData(byte[] signatureImageData) { this.signatureImageData = signatureImageData; }
    public String getSignerName() { return signerName; }
    public void setSignerName(String signerName) { this.signerName = signerName; }
    public String getIpAddress() { return ipAddress; }
    public void setIpAddress(String ipAddress) { this.ipAddress = ipAddress; }
    public LocalDateTime getSignedAt() { return signedAt; }
    public void setSignedAt(LocalDateTime signedAt) { this.signedAt = signedAt; }
}