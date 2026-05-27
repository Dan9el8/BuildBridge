package com.buildbridge.util;

import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;
import javax.imageio.ImageIO;

public class SignatureUtil {

    /**
     * Converts a Base64 encoded signature string (e.g., from a canvas signature pad)
     * into a byte array.
     */
    public static byte[] convertBase64ToBytes(String base64Signature) {
        if (base64Signature == null || base64Signature.isEmpty()) {
            throw new IllegalArgumentException("Signature data cannot be empty");
        }
        // Remove data URL prefix if present (e.g., "data:image/png;base64,")
        String cleanBase64 = base64Signature;
        if (cleanBase64.contains(",")) {
            cleanBase64 = cleanBase64.substring(cleanBase64.indexOf(",") + 1);
        }
        return Base64.getDecoder().decode(cleanBase64);
    }

    /**
     * Validates that the signature image is not blank (contains at least some non‑white pixels).
     * This helps prevent empty signature submissions.
     */
    public static boolean isSignatureBlank(byte[] signatureData) throws IOException {
        try (ByteArrayInputStream bais = new ByteArrayInputStream(signatureData)) {
            BufferedImage image = ImageIO.read(bais);
            if (image == null) return true;

            int width = image.getWidth();
            int height = image.getHeight();
            int threshold = 10; // consider blank if fewer than 10 non‑white pixels

            int nonWhiteCount = 0;
            for (int y = 0; y < height && nonWhiteCount < threshold; y++) {
                for (int x = 0; x < width && nonWhiteCount < threshold; x++) {
                    int rgb = image.getRGB(x, y);
                    int r = (rgb >> 16) & 0xFF;
                    int g = (rgb >> 8) & 0xFF;
                    int b = rgb & 0xFF;
                    // If pixel is not very light (white-ish)
                    if (r < 240 || g < 240 || b < 240) {
                        nonWhiteCount++;
                    }
                }
            }
            return nonWhiteCount < threshold;
        }
    }

    /**
     * Resizes a signature image to a standard size (e.g., 200x80) to save storage.
     */
    public static byte[] resizeSignature(byte[] originalData, int targetWidth, int targetHeight) throws IOException {
        try (ByteArrayInputStream bais = new ByteArrayInputStream(originalData);
             ByteArrayOutputStream baos = new ByteArrayOutputStream()) {

            BufferedImage original = ImageIO.read(bais);
            if (original == null) return originalData;

            java.awt.Image scaled = original.getScaledInstance(targetWidth, targetHeight, java.awt.Image.SCALE_SMOOTH);
            BufferedImage resized = new BufferedImage(targetWidth, targetHeight, BufferedImage.TYPE_INT_ARGB);
            resized.getGraphics().drawImage(scaled, 0, 0, null);

            ImageIO.write(resized, "png", baos);
            return baos.toByteArray();
        }
    }
}