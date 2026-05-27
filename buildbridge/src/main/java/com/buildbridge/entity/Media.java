package com.buildbridge.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "media")
public class Media {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "step_id", nullable = false)
    private Step step;

    private String fileName;
    private String fileType;  // MIME type

    @Column(columnDefinition = "BYTEA")
    private byte[] fileData;

    @Column(name = "uploaded_by")
    private Long uploadedBy;  // user id who uploaded

    @CreationTimestamp
    private LocalDateTime uploadedAt;

    // Constructors
    public Media() {}

    public Media(Step step, String fileName, String fileType, byte[] fileData, Long uploadedBy) {
        this.step = step;
        this.fileName = fileName;
        this.fileType = fileType;
        this.fileData = fileData;
        this.uploadedBy = uploadedBy;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Step getStep() { return step; }
    public void setStep(Step step) { this.step = step; }
    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }
    public String getFileType() { return fileType; }
    public void setFileType(String fileType) { this.fileType = fileType; }
    public byte[] getFileData() { return fileData; }
    public void setFileData(byte[] fileData) { this.fileData = fileData; }
    public Long getUploadedBy() { return uploadedBy; }
    public void setUploadedBy(Long uploadedBy) { this.uploadedBy = uploadedBy; }
    public LocalDateTime getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }
}