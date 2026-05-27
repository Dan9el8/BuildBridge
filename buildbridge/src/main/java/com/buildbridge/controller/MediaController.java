package com.buildbridge.controller;

import com.buildbridge.service.MediaService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/api/steps/{stepId}/media")
public class MediaController {

    private final MediaService mediaService;

    public MediaController(MediaService mediaService) {
        this.mediaService = mediaService;
    }

    // Upload a file (photo/video) to a step
    @PostMapping
    public ResponseEntity<?> uploadMedia(@PathVariable Long stepId,
                                         @RequestParam("file") MultipartFile file) throws IOException {
        mediaService.uploadMedia(stepId, file);
        return ResponseEntity.status(HttpStatus.CREATED).body("File uploaded successfully");
    }

    // Retrieve a media file by its ID
    @GetMapping("/{mediaId}")
    public ResponseEntity<byte[]> getMedia(@PathVariable Long mediaId) {
        com.buildbridge.service.MediaService.MediaFile file = mediaService.getMedia(mediaId);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(file.getContentType()))
                .body(file.getData());
    }

    // Delete a media file (optional)
    @DeleteMapping("/{mediaId}")
    public ResponseEntity<?> deleteMedia(@PathVariable Long mediaId) {
        mediaService.deleteMedia(mediaId);
        return ResponseEntity.ok("Media deleted");
    }
}
