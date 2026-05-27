package com.buildbridge.service;

import com.buildbridge.entity.Project;
import com.buildbridge.entity.User;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;

@Service
public class PdfGenerationService {

    public byte[] generateAgreementPdf(Project project, User owner, User contractor) {
        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Document document = new Document();
            PdfWriter.getInstance(document, out);
            document.open();

            // Title
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
            Paragraph title = new Paragraph("Construction Agreement", titleFont);
            title.setAlignment(Paragraph.ALIGN_CENTER);
            document.add(title);
            document.add(new Paragraph(" ")); // empty line

            // Date
            document.add(new Paragraph("Date: " + LocalDateTime.now().toString()));
            document.add(new Paragraph(" "));

            // Parties
            document.add(new Paragraph("This Agreement is made between:"));
            document.add(new Paragraph("Project Owner: " + owner.getFullName() + " (" + owner.getCompanyName() + ")"));
            if (contractor != null) {
                document.add(new Paragraph("Contractor: " + contractor.getFullName() + " (" + contractor.getCompanyName() + ")"));
            } else {
                document.add(new Paragraph("Contractor: To be assigned upon proposal acceptance"));
            }
            document.add(new Paragraph(" "));

            // Project details
            document.add(new Paragraph("Project Details:"));
            document.add(new Paragraph("Title: " + project.getTitle()));
            document.add(new Paragraph("Description: " + project.getDescription()));
            document.add(new Paragraph("Budget: $" + project.getBudget()));
            document.add(new Paragraph("Location: " + project.getLocation()));
            document.add(new Paragraph(" "));

            // Terms (simplified)
            document.add(new Paragraph("Terms and Conditions:"));
            document.add(new Paragraph("1. The contractor agrees to complete the work as described."));
            document.add(new Paragraph("2. Payment will be made according to the agreed schedule."));
            document.add(new Paragraph("3. Both parties agree to the steps defined in the platform."));
            document.add(new Paragraph(" "));

            // Signature placeholders
            document.add(new Paragraph("_________________________"));
            document.add(new Paragraph("Project Owner Signature"));
            document.add(new Paragraph(" "));
            document.add(new Paragraph("_________________________"));
            document.add(new Paragraph("Contractor Signature"));

            document.close();
            return out.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate PDF", e);
        }
    }
}