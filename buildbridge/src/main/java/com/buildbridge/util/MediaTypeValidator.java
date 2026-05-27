package com.buildbridge.util;

import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;
import java.util.List;

public class MediaTypeValidator {

    private static final List<String> ALLOWED_IMAGE_TYPES = Arrays.asList(
            "image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"
    );

    private static final List<String> ALLOWED_VIDEO_TYPES = Arrays.asList(
            "video/mp4", "video/mpeg", "video/quicktime", "video/x-msvideo"
    );

    private static final long MAX_IMAGE_SIZE = 10 * 1024 * 1024;      // 10 MB
    private static final long MAX_VIDEO_SIZE = 50 * 1024 * 1024;      // 50 MB

    /**
     * Checks if the uploaded file is a valid image.
     */
    public static boolean isValidImage(MultipartFile file) {
        String contentType = file.getContentType();
        return contentType != null && ALLOWED_IMAGE_TYPES.contains(contentType);
    }

    /**
     * Checks if the uploaded file is a valid video.
     */
    public static boolean isValidVideo(MultipartFile file) {
        String contentType = file.getContentType();
        return contentType != null && ALLOWED_VIDEO_TYPES.contains(contentType);
    }

    /**
     * Checks if the uploaded file is either an image or video.
     */
    public static boolean isValidMedia(MultipartFile file) {
        return isValidImage(file) || isValidVideo(file);
    }

    /**
     * Checks the file size against the limit based on type.
     */
    public static boolean isWithinSizeLimit(MultipartFile file) {
        long size = file.getSize();
        if (isValidImage(file)) {
            return size <= MAX_IMAGE_SIZE;
        } else if (isValidVideo(file)) {
            return size <= MAX_VIDEO_SIZE;
        }
        return false;
    }

    /**
     * Returns the human‑readable max allowed size for the file type.
     */
    public static String getMaxAllowedSize(MultipartFile file) {
        if (isValidImage(file)) {
            return "10 MB";
        } else if (isValidVideo(file)) {
            return "50 MB";
        }
        return "unknown";
    }
}