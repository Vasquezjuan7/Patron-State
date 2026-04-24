package com.ucc.statepattern;

import com.lowagie.text.Document;
import com.lowagie.text.Font;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Base64;

@Service
public class PdfService {

    public String generateInvoiceBase64(String planName) {
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            Document document = new Document();
            PdfWriter.getInstance(document, baos);
            document.open();
            
            Font titleFont = new Font(Font.HELVETICA, 18, Font.BOLD);
            Font normalFont = new Font(Font.HELVETICA, 12, Font.NORMAL);
            
            document.add(new Paragraph("FACTURA DE SUSCRIPCION - UCC SaaS", titleFont));
            document.add(new Paragraph(" "));
            
            String date = LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm:ss"));
            document.add(new Paragraph("Fecha de Emision: " + date, normalFont));
            document.add(new Paragraph("Cliente: Usuario de Demostracion", normalFont));
            document.add(new Paragraph("Concepto: Pago por mejora de plan", normalFont));
            document.add(new Paragraph("Nuevo Plan Adquirido: " + planName, normalFont));
            
            document.add(new Paragraph(" "));
            document.add(new Paragraph("¡Gracias por confiar en nuestro sistema de suscripciones!", normalFont));
            
            document.close();
            
            return Base64.getEncoder().encodeToString(baos.toByteArray());
        } catch (Exception e) {
            System.err.println("Error generando PDF: " + e.getMessage());
            return null;
        }
    }
}
