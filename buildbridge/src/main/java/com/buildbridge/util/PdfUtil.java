package com.buildbridge.util;

import com.lowagie.text.DocumentException;
import com.lowagie.text.Element;
import com.lowagie.text.Image;
import com.lowagie.text.pdf.BaseFont;
import com.lowagie.text.pdf.PdfContentByte;
import com.lowagie.text.pdf.PdfReader;
import com.lowagie.text.pdf.PdfStamper;

import java.awt.Color;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;

public class PdfUtil {

    public static byte[] addSignatureToPdf(
            byte[] originalPdf,
            byte[] signatureImg,
            int pageNumber,
            float x,
            float y
    ) throws IOException, DocumentException {

        try (
                ByteArrayInputStream bais = new ByteArrayInputStream(originalPdf);
                ByteArrayOutputStream baos = new ByteArrayOutputStream()
        ) {

            PdfReader reader = new PdfReader(bais);
            PdfStamper stamper = new PdfStamper(reader, baos);

            Image img = Image.getInstance(signatureImg);
            img.setAbsolutePosition(x, y);
            img.scaleToFit(150, 50);

            PdfContentByte overContent = stamper.getOverContent(pageNumber);
            overContent.addImage(img);

            stamper.close();
            reader.close();

            return baos.toByteArray();
        }
    }

    public static byte[] addWatermark(
            byte[] originalPdf,
            String watermarkText
    ) throws IOException, DocumentException {

        try (
                ByteArrayInputStream bais = new ByteArrayInputStream(originalPdf);
                ByteArrayOutputStream baos = new ByteArrayOutputStream()
        ) {

            PdfReader reader = new PdfReader(bais);
            PdfStamper stamper = new PdfStamper(reader, baos);

            int totalPages = reader.getNumberOfPages();

            for (int i = 1; i <= totalPages; i++) {

                PdfContentByte over = stamper.getOverContent(i);

                over.beginText();

                BaseFont baseFont = BaseFont.createFont(
                        BaseFont.HELVETICA,
                        BaseFont.WINANSI,
                        BaseFont.EMBEDDED
                );

                over.setFontAndSize(baseFont, 40);

                over.setColorFill(new Color(200, 200, 200));

                over.showTextAligned(
                        Element.ALIGN_CENTER,
                        watermarkText,
                        300,
                        400,
                        45
                );

                over.endText();
            }

            stamper.close();
            reader.close();

            return baos.toByteArray();
        }
    }
}