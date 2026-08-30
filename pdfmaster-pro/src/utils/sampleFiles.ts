import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle } from 'docx';

/**
 * Creates a real, 100% valid PDF file with professional typography and formatting.
 */
export async function createRealSamplePdf(
  filename = 'Sample_Financial_Report.pdf',
  title = 'Annual Financial & Operations Summary'
): Promise<File> {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Page 1: Executive Overview
  const page1 = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page1.getSize();

  // Top colored header banner
  page1.drawRectangle({
    x: 0,
    y: height - 90,
    width,
    height: 90,
    color: rgb(0.08, 0.18, 0.36),
  });

  page1.drawText('PDFMASTER PRO ENTERPRISE SUITE', {
    x: 45,
    y: height - 42,
    size: 10,
    font: fontBold,
    color: rgb(0.4, 0.7, 1.0),
  });

  page1.drawText(title, {
    x: 45,
    y: height - 68,
    size: 18,
    font: fontBold,
    color: rgb(1, 1, 1),
  });

  let currentY = height - 125;

  page1.drawText('Executive Summary & Strategic Overview', {
    x: 45,
    y: currentY,
    size: 14,
    font: fontBold,
    color: rgb(0.1, 0.15, 0.25),
  });

  currentY -= 20;

  const summaryParagraphs = [
    'This verified sample document demonstrates full standard PDF compliance (ISO 32000-1).',
    'All objects, font descriptor dictionaries, content streams, and cross-reference tables',
    'are rendered in standard vector format for testing conversions, merges, compression, and editing.',
  ];

  for (const p of summaryParagraphs) {
    page1.drawText(p, {
      x: 45,
      y: currentY,
      size: 10.5,
      font: fontRegular,
      color: rgb(0.25, 0.3, 0.35),
    });
    currentY -= 17;
  }

  currentY -= 15;

  // Key Performance Indicators Box
  page1.drawRectangle({
    x: 45,
    y: currentY - 75,
    width: width - 90,
    height: 75,
    color: rgb(0.96, 0.97, 1.0),
    borderColor: rgb(0.8, 0.86, 0.98),
    borderWidth: 1,
  });

  page1.drawText('Key Metrics Highlights:', {
    x: 60,
    y: currentY - 22,
    size: 11,
    font: fontBold,
    color: rgb(0.1, 0.25, 0.6),
  });

  page1.drawText('• Annual Revenue Growth: +42.8% Year-over-Year', {
    x: 60,
    y: currentY - 40,
    size: 9.5,
    font: fontRegular,
    color: rgb(0.2, 0.25, 0.3),
  });

  page1.drawText('• Document Processing Speed: < 250ms Average Latency', {
    x: 60,
    y: currentY - 56,
    size: 9.5,
    font: fontRegular,
    color: rgb(0.2, 0.25, 0.3),
  });

  page1.drawText('• Security Standard: 256-Bit TLS In-Transit Encryption', {
    x: 320,
    y: currentY - 40,
    size: 9.5,
    font: fontRegular,
    color: rgb(0.2, 0.25, 0.3),
  });

  page1.drawText('• Global Availability: 99.99% Cloud Uptime SLA', {
    x: 320,
    y: currentY - 56,
    size: 9.5,
    font: fontRegular,
    color: rgb(0.2, 0.25, 0.3),
  });

  currentY -= 115;

  // Section 2: Department Breakdown Table
  page1.drawText('Operational Department Allocations', {
    x: 45,
    y: currentY,
    size: 13,
    font: fontBold,
    color: rgb(0.1, 0.15, 0.25),
  });

  currentY -= 20;

  // Table header
  page1.drawRectangle({
    x: 45,
    y: currentY - 22,
    width: width - 90,
    height: 22,
    color: rgb(0.15, 0.25, 0.45),
  });

  page1.drawText('Department', { x: 55, y: currentY - 15, size: 9, font: fontBold, color: rgb(1, 1, 1) });
  page1.drawText('Quarterly Target', { x: 200, y: currentY - 15, size: 9, font: fontBold, color: rgb(1, 1, 1) });
  page1.drawText('Delivered', { x: 340, y: currentY - 15, size: 9, font: fontBold, color: rgb(1, 1, 1) });
  page1.drawText('Status', { x: 460, y: currentY - 15, size: 9, font: fontBold, color: rgb(1, 1, 1) });

  const tableRows = [
    { dept: 'Cloud Infrastructure', target: '$1,250,000', delivered: '$1,290,000', status: 'Completed' },
    { dept: 'Security & Compliance', target: '$450,000', delivered: '$465,000', status: 'Verified' },
    { dept: 'Product Engineering', target: '$2,800,000', delivered: '$2,780,000', status: 'On Track' },
    { dept: 'User Experience & Design', target: '$600,000', delivered: '$620,000', status: 'Delivered' },
  ];

  currentY -= 22;
  tableRows.forEach((row, idx) => {
    const rowBg = idx % 2 === 0 ? rgb(0.97, 0.98, 1.0) : rgb(1, 1, 1);
    page1.drawRectangle({
      x: 45,
      y: currentY - 20,
      width: width - 90,
      height: 20,
      color: rowBg,
      borderColor: rgb(0.88, 0.9, 0.95),
      borderWidth: 0.5,
    });

    page1.drawText(row.dept, { x: 55, y: currentY - 14, size: 8.5, font: fontRegular, color: rgb(0.2, 0.25, 0.3) });
    page1.drawText(row.target, { x: 200, y: currentY - 14, size: 8.5, font: fontRegular, color: rgb(0.2, 0.25, 0.3) });
    page1.drawText(row.delivered, { x: 340, y: currentY - 14, size: 8.5, font: fontBold, color: rgb(0.1, 0.2, 0.4) });
    page1.drawText(row.status, { x: 460, y: currentY - 14, size: 8.5, font: fontBold, color: rgb(0.1, 0.6, 0.3) });
    currentY -= 20;
  });

  currentY -= 35;

  // Sign-off section
  page1.drawText('Document Approval & Verification', {
    x: 45,
    y: currentY,
    size: 11,
    font: fontBold,
    color: rgb(0.1, 0.15, 0.25),
  });

  currentY -= 15;
  page1.drawText('Authorized Corporate Signature: _______________________      Date: ____________', {
    x: 45,
    y: currentY,
    size: 9,
    font: fontOblique,
    color: rgb(0.4, 0.45, 0.5),
  });

  // Footer page numbering
  page1.drawText('Page 1 of 1  •  PDFMaster Pro Verified Document', {
    x: width / 2 - 90,
    y: 25,
    size: 8.5,
    font: fontRegular,
    color: rgb(0.5, 0.55, 0.6),
  });

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  return new File([blob], filename, { type: 'application/pdf', lastModified: Date.now() });
}

/**
 * Creates a real, 100% valid Microsoft Word .docx file with rich formatting.
 */
export async function createRealSampleDocx(
  filename = 'Annual_Quarterly_Report.docx',
  title = 'Annual Corporate Strategy & Operations Report'
): Promise<File> {
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({
            text: title,
            heading: HeadingLevel.HEADING_1,
            spacing: { after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'Prepared by Enterprise Document Services | Status: Final Approved',
                italics: true,
                color: '555555',
              }),
            ],
            spacing: { after: 300 },
          }),
          new Paragraph({
            text: '1. Executive Summary',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 150 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'This authentic Microsoft Word (.docx) document has been dynamically generated for high-precision testing. It includes structured headings, paragraphs, bullet points, and tables that are fully compatible with Word to PDF and PDF to Word converters.',
              }),
            ],
            spacing: { after: 200 },
          }),
          new Paragraph({
            text: '2. Key Objectives & Milestones',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 150 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: '• Objective A: ', bold: true }),
              new TextRun({ text: 'Achieve zero data loss during high-speed document format transitions.' }),
            ],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: '• Objective B: ', bold: true }),
              new TextRun({ text: 'Maintain full vector fidelity and crisp font outlines across all platforms.' }),
            ],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: '• Objective C: ', bold: true }),
              new TextRun({ text: 'Ensure instant client-side and server-side processing with robust error handling.' }),
            ],
            spacing: { after: 250 },
          }),
          new Paragraph({
            text: '3. Compliance Summary',
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 150 },
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: 'Standard', bold: true })] })],
                    shading: { fill: 'E2E8F0' },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: 'Specification', bold: true })] })],
                    shading: { fill: 'E2E8F0' },
                  }),
                  new TableCell({
                    children: [new Paragraph({ children: [new TextRun({ text: 'Status', bold: true })] })],
                    shading: { fill: 'E2E8F0' },
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph('ISO/IEC 29500')] }),
                  new TableCell({ children: [new Paragraph('Office Open XML (.docx)')] }),
                  new TableCell({ children: [new Paragraph('100% Compliant')] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph('ISO 32000-1')] }),
                  new TableCell({ children: [new Paragraph('PDF 1.7 Standard')] }),
                  new TableCell({ children: [new Paragraph('Verified')] }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  return new File([blob], filename, {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    lastModified: Date.now(),
  });
}

/**
 * Creates a real, high-resolution graphic JPEG image.
 */
export async function createRealSampleImage(
  filename = 'HighRes_Presentation_Slide.jpg',
  title = 'Corporate Presentation Slide'
): Promise<File> {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 800;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Gradient Background
    const gradient = ctx.createLinearGradient(0, 0, 1200, 800);
    gradient.addColorStop(0, '#1e293b');
    gradient.addColorStop(0.5, '#0f172a');
    gradient.addColorStop(1, '#0284c7');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 800);

    // Decorative grid circles
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    for (let r = 80; r < 600; r += 80) {
      ctx.beginPath();
      ctx.arc(600, 400, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Card background
    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.roundRect(100, 100, 1000, 600, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.stroke();

    // Badge
    ctx.fillStyle = '#3b82f6';
    ctx.roundRect(140, 140, 200, 36, 18);
    ctx.fill();
    ctx.font = 'bold 14px sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('FEATURED PRESENTATION', 160, 163);

    // Slide Title
    ctx.font = 'bold 38px sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(title, 140, 240);

    ctx.font = '20px sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('High-Definition Visual Asset for Multi-Format PDF Conversion', 140, 280);

    // Bullet Cards
    const features = [
      { title: 'Vector Sharpness', desc: 'Embedded with lossless 300+ DPI scaling' },
      { title: 'Page Fit Profiles', desc: 'Automatic Portrait and Landscape fitting' },
      { title: 'Zero Margin Bleed', desc: 'Edge-to-edge printing with crisp borders' },
    ];

    features.forEach((f, idx) => {
      const cardY = 340 + idx * 100;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.roundRect(140, cardY, 920, 80, 16);
      ctx.fill();

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(`0${idx + 1}.  ${f.title}`, 170, cardY + 36);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '16px sans-serif';
      ctx.fillText(f.desc, 170, cardY + 62);
    });
  }

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(new File([blob], filename, { type: 'image/jpeg', lastModified: Date.now() }));
        } else {
          // Fallback
          resolve(new File([new Blob(['sample'])], filename, { type: 'image/jpeg' }));
        }
      },
      'image/jpeg',
      0.95
    );
  });
}
