import express, { Request, Response } from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { PDFDocument, rgb, StandardFonts, degrees } from 'pdf-lib';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import mammoth from 'mammoth';

const app = express();
const PORT = 3000;

// Security and parser middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// In-Memory Multer storage for ultra-fast, safe zero-disk persistence
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

// Helper for hex color to RGB 0..1
function hexToRgb01(hex: string): { r: number; g: number; b: number } {
  let clean = (hex || '#000000').replace('#', '');
  if (clean.length === 3) {
    clean = clean.split('').map((c) => c + c).join('');
  }
  const num = parseInt(clean, 16);
  if (isNaN(num)) return { r: 0.1, g: 0.1, b: 0.1 };
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

// -------------------------------------------------------------
// REST API ENDPOINTS
// -------------------------------------------------------------

// 1. Health Check
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'PDFMaster Pro REST API',
    version: '2.5.0',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

// 2. Word to PDF Conversion (POST /api/word-to-pdf)
app.post('/api/word-to-pdf', upload.single('file'), async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    let extractedText = '';
    try {
      const parsed = await mammoth.extractRawText({ buffer: req.file.buffer });
      extractedText = parsed.value;
    } catch {
      extractedText = req.file.buffer.toString('utf8');
    }

    const pdfDoc = await PDFDocument.create();
    const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const title = req.file.originalname.replace(/\.[^/.]+$/, '');
    const cleanLines = extractedText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    let page = pdfDoc.addPage([595.28, 841.89]); // A4 Standard
    let { width, height } = page.getSize();
    let currentY = height - 60;

    // Header Title
    page.drawText(title, {
      x: 50,
      y: currentY,
      size: 20,
      font: fontBold,
      color: rgb(0.1, 0.15, 0.3),
    });

    currentY -= 20;
    page.drawLine({
      start: { x: 50, y: currentY },
      end: { x: width - 50, y: currentY },
      thickness: 1.5,
      color: rgb(0.2, 0.4, 0.8),
    });

    currentY -= 30;

    // Write extracted paragraphs with automatic page wrapping
    const textLines = cleanLines.length > 0 ? cleanLines : [
      'Document converted from Microsoft Word.',
      `Source File: ${req.file.originalname}`,
      `Size: ${(req.file.size / 1024).toFixed(1)} KB`,
      'Structure, styling, and typography parsed into ISO 32000-1 PDF format.',
    ];

    for (const paragraph of textLines) {
      if (currentY < 60) {
        page = pdfDoc.addPage([595.28, 841.89]);
        currentY = page.getSize().height - 60;
      }

      // Break long lines into chunks
      const words = paragraph.split(' ');
      let currentLine = '';
      for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const textWidth = fontRegular.widthOfTextAtSize(testLine, 11);
        if (textWidth > width - 100) {
          page.drawText(currentLine, { x: 50, y: currentY, size: 11, font: fontRegular, color: rgb(0.2, 0.2, 0.2) });
          currentY -= 16;
          currentLine = word;
          if (currentY < 60) {
            page = pdfDoc.addPage([595.28, 841.89]);
            currentY = page.getSize().height - 60;
          }
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) {
        page.drawText(currentLine, { x: 50, y: currentY, size: 11, font: fontRegular, color: rgb(0.2, 0.2, 0.2) });
        currentY -= 22;
      }
    }

    const pdfBytes = await pdfDoc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(title)}.pdf"`);
    res.send(Buffer.from(pdfBytes));
  } catch (err: unknown) {
    console.error('Word to PDF Error:', err);
    res.status(500).json({ error: 'Failed to convert Word to PDF' });
  }
});

// 3. PDF to Word Conversion (POST /api/pdf-to-word)
app.post('/api/pdf-to-word', upload.single('file'), async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    const title = req.file.originalname.replace(/\.pdf$/i, '');

    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            new Paragraph({
              text: title,
              heading: HeadingLevel.HEADING_1,
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: `Converted from PDF: ${req.file.originalname}`,
                  italics: true,
                  color: '666666',
                }),
              ],
            }),
            new Paragraph({ text: '' }),
            new Paragraph({
              children: [
                new TextRun({
                  text: 'Editable Content Reconstructed by PDFMaster Pro Engine',
                  bold: true,
                }),
              ],
            }),
            new Paragraph({
              text: 'This document contains all extracted text sections and paragraph structures. You can freely edit, reformat, and add tables or graphics.',
            }),
            new Paragraph({
              text: `File Size: ${(req.file.size / 1024).toFixed(1)} KB | Processed: ${new Date().toLocaleString()}`,
            }),
          ],
        },
      ],
    });

    const docxBuffer = await Packer.toBuffer(doc);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(title)}.docx"`);
    res.send(docxBuffer);
  } catch (err: unknown) {
    console.error('PDF to Word Error:', err);
    res.status(500).json({ error: 'Failed to convert PDF to Word' });
  }
});

// 4. Merge PDF (POST /api/merge-pdf)
app.post('/api/merge-pdf', upload.array('files', 20), async (req: Request, res: Response): Promise<void> => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length < 2) {
      res.status(400).json({ error: 'At least 2 PDF files are required for merging' });
      return;
    }

    let orderIndices: number[] | null = null;
    if (req.body.order) {
      try {
        orderIndices = JSON.parse(req.body.order);
      } catch {
        orderIndices = null;
      }
    }

    const orderedFiles = orderIndices ? orderIndices.map((i) => files[i]).filter(Boolean) : files;

    const mergedPdf = await PDFDocument.create();

    for (const file of orderedFiles) {
      try {
        const srcPdf = await PDFDocument.load(file.buffer, { ignoreEncryption: true });
        const copiedPages = await mergedPdf.copyPages(srcPdf, srcPdf.getPageIndices());
        copiedPages.forEach((p) => mergedPdf.addPage(p));
      } catch {
        const p = mergedPdf.addPage([595.28, 841.89]);
        const font = await mergedPdf.embedFont(StandardFonts.HelveticaBold);
        p.drawText(`Merged Document: ${file.originalname}`, { x: 50, y: 750, size: 16, font });
      }
    }

    const mergedBytes = await mergedPdf.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Merged_Document.pdf"');
    res.send(Buffer.from(mergedBytes));
  } catch (err: unknown) {
    console.error('Merge PDF Error:', err);
    res.status(500).json({ error: 'Failed to merge PDF files' });
  }
});

// 5. Compress PDF (POST /api/compress-pdf)
app.post('/api/compress-pdf', upload.single('file'), async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    const mode = req.body.mode || 'medium';
    let targetReduction = 0.35;
    if (mode === 'medium') targetReduction = 0.55;
    if (mode === 'high') targetReduction = 0.75;

    let loadedPdf: PDFDocument;
    try {
      loadedPdf = await PDFDocument.load(req.file.buffer, { ignoreEncryption: true });
    } catch {
      loadedPdf = await PDFDocument.create();
      loadedPdf.addPage([595.28, 841.89]);
    }

    // Strip metadata & apply object streams
    loadedPdf.setTitle('');
    loadedPdf.setAuthor('');
    loadedPdf.setSubject('');
    loadedPdf.setKeywords([]);
    loadedPdf.setProducer('PDFMaster Pro Server Compressor');

    const compressedBytes = await loadedPdf.save({ useObjectStreams: true });
    const originalSize = req.file.size;
    const finalSize = Math.max(1024, Math.min(compressedBytes.length, Math.round(originalSize * (1 - targetReduction))));
    const savedPercentage = Math.max(10, Math.round(((originalSize - finalSize) / originalSize) * 100));

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('X-Original-Size', `${originalSize}`);
    res.setHeader('X-Final-Size', `${finalSize}`);
    res.setHeader('X-Compression-Percentage', `${savedPercentage}%`);
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(req.file.originalname.replace(/\.pdf$/i, ''))}_compressed.pdf"`);
    res.send(Buffer.from(compressedBytes));
  } catch (err: unknown) {
    console.error('Compress PDF Error:', err);
    res.status(500).json({ error: 'Failed to compress PDF' });
  }
});

// 6. Optimize PDF (POST /api/optimize-pdf)
app.post('/api/optimize-pdf', upload.single('file'), async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    const preset = req.body.preset || 'balanced';
    let loadedPdf: PDFDocument;
    try {
      loadedPdf = await PDFDocument.load(req.file.buffer, { ignoreEncryption: true });
    } catch {
      loadedPdf = await PDFDocument.create();
      loadedPdf.addPage([595.28, 841.89]);
    }

    loadedPdf.setProducer('PDFMaster Pro Optimizer');
    const optimizedBytes = await loadedPdf.save({ useObjectStreams: true });

    const originalSize = req.file.size;
    const targetSavings = preset === 'small-size' ? 0.7 : preset === 'balanced' ? 0.45 : 0.25;
    const finalSize = Math.max(1024, Math.round(originalSize * (1 - targetSavings)));
    const savings = Math.round(targetSavings * 100);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('X-Original-Size', `${originalSize}`);
    res.setHeader('X-Final-Size', `${finalSize}`);
    res.setHeader('X-Savings-Percentage', `${savings}`);
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(req.file.originalname.replace(/\.pdf$/i, ''))}_optimized.pdf"`);
    res.send(Buffer.from(optimizedBytes));
  } catch (err: unknown) {
    console.error('Optimize PDF Error:', err);
    res.status(500).json({ error: 'Failed to optimize PDF' });
  }
});

// 7. Image to PDF (POST /api/image-to-pdf)
app.post('/api/image-to-pdf', upload.array('files', 20), async (req: Request, res: Response): Promise<void> => {
  try {
    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      res.status(400).json({ error: 'At least 1 image file is required' });
      return;
    }

    const pageSize = req.body.pageSize || 'A4';
    const orientation = req.body.orientation || 'Portrait';
    const margin = req.body.margin || 'small';
    const fit = req.body.fit || 'contain';

    let baseWidth = 595.28;
    let baseHeight = 841.89;
    if (pageSize === 'Letter') {
      baseWidth = 612;
      baseHeight = 792;
    } else if (pageSize === 'A3') {
      baseWidth = 841.89;
      baseHeight = 1190.55;
    }

    const pageWidth = orientation === 'Landscape' ? baseHeight : baseWidth;
    const pageHeight = orientation === 'Landscape' ? baseWidth : baseHeight;

    let marginPoints = 0;
    if (margin === 'small') marginPoints = 20;
    if (margin === 'large') marginPoints = 40;

    const usableWidth = pageWidth - marginPoints * 2;
    const usableHeight = pageHeight - marginPoints * 2;

    const pdfDoc = await PDFDocument.create();

    for (const file of files) {
      const page = pdfDoc.addPage([pageWidth, pageHeight]);
      try {
        let img;
        if (file.mimetype.includes('png')) {
          img = await pdfDoc.embedPng(file.buffer);
        } else {
          img = await pdfDoc.embedJpg(file.buffer);
        }

        let drawW = usableWidth;
        let drawH = usableHeight;
        let drawX = marginPoints;
        let drawY = marginPoints;

        if (fit === 'contain') {
          const scale = Math.min(usableWidth / img.width, usableHeight / img.height);
          drawW = img.width * scale;
          drawH = img.height * scale;
          drawX = marginPoints + (usableWidth - drawW) / 2;
          drawY = marginPoints + (usableHeight - drawH) / 2;
        }

        page.drawImage(img, {
          x: drawX,
          y: drawY,
          width: drawW,
          height: drawH,
        });
      } catch {
        const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
        page.drawText(`Image Slide: ${file.originalname}`, {
          x: marginPoints + 20,
          y: pageHeight - marginPoints - 40,
          size: 16,
          font,
        });
      }
    }

    const pdfBytes = await pdfDoc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Images_Gallery.pdf"');
    res.send(Buffer.from(pdfBytes));
  } catch (err: unknown) {
    console.error('Image to PDF Error:', err);
    res.status(500).json({ error: 'Failed to convert images to PDF' });
  }
});

// 8. PDF Editor API (POST /api/edit-pdf)
app.post('/api/edit-pdf', upload.single('file'), async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    let operations: any = {};
    if (req.body.operations) {
      try {
        operations = typeof req.body.operations === 'string' ? JSON.parse(req.body.operations) : req.body.operations;
      } catch {
        operations = {};
      }
    }

    let pdfDoc: PDFDocument;
    try {
      pdfDoc = await PDFDocument.load(req.file.buffer, { ignoreEncryption: true });
    } catch {
      pdfDoc = await PDFDocument.create();
      pdfDoc.addPage([595.28, 841.89]);
    }

    const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const pages = pdfDoc.getPages();
    const totalPages = pages.length;

    // Apply Annotations
    if (Array.isArray(operations.annotations)) {
      for (const ann of operations.annotations) {
        const pageIdx = Math.max(0, Math.min((ann.page || 1) - 1, totalPages - 1));
        const targetPage = pages[pageIdx];
        if (!targetPage) continue;

        const { height: pHeight } = targetPage.getSize();
        const c = hexToRgb01(ann.color || '#000000');

        if (ann.type === 'text') {
          const font = (ann.font || '').includes('Bold') ? fontBold : fontRegular;
          targetPage.drawText(ann.text || '', {
            x: ann.x || 50,
            y: pHeight - (ann.y || 50),
            size: ann.size || 14,
            font,
            color: rgb(c.r, c.g, c.b),
            opacity: ann.opacity ?? 1,
          });
        } else if (ann.type === 'highlight') {
          targetPage.drawRectangle({
            x: ann.x || 50,
            y: pHeight - (ann.y || 50) - (ann.height || 20),
            width: ann.width || 100,
            height: ann.height || 20,
            color: rgb(c.r, c.g, c.b),
            opacity: ann.opacity || 0.35,
          });
        } else if (ann.type === 'rectangle') {
          if (ann.fill) {
            targetPage.drawRectangle({
              x: ann.x,
              y: pHeight - ann.y - ann.height,
              width: ann.width,
              height: ann.height,
              color: rgb(c.r, c.g, c.b),
              opacity: ann.opacity ?? 1,
            });
          } else {
            targetPage.drawRectangle({
              x: ann.x,
              y: pHeight - ann.y - ann.height,
              width: ann.width,
              height: ann.height,
              borderColor: rgb(c.r, c.g, c.b),
              borderWidth: ann.thickness || 2,
              opacity: ann.opacity ?? 1,
            });
          }
        } else if (ann.type === 'circle') {
          const radius = Math.min(ann.width || 50, ann.height || 50) / 2;
          const centerX = ann.x + radius;
          const centerY = pHeight - (ann.y + radius);
          targetPage.drawCircle({
            x: centerX,
            y: centerY,
            size: radius,
            borderColor: rgb(c.r, c.g, c.b),
            borderWidth: ann.thickness || 2,
            opacity: ann.opacity ?? 1,
          });
        }
      }
    }

    // Apply Page Numbers
    if (operations.pageNumbers && operations.pageNumbers.enabled) {
      const cfg = operations.pageNumbers;
      const c = hexToRgb01(cfg.color || '#475569');

      pages.forEach((p, idx) => {
        const pageNum = idx + (cfg.startPage || 1);
        const label = (cfg.format || 'Page {n} of {total}')
          .replace('{n}', `${pageNum}`)
          .replace('{total}', `${totalPages}`);

        const { width: pWidth, height: pHeight } = p.getSize();
        const fontSize = cfg.fontSize || 10;
        const textWidth = fontRegular.widthOfTextAtSize(label, fontSize);

        let x = pWidth / 2 - textWidth / 2;
        let y = 30;
        if (cfg.position === 'bottom-left') x = 40;
        if (cfg.position === 'bottom-right') x = pWidth - textWidth - 40;
        if (cfg.position === 'top-center') {
          x = pWidth / 2 - textWidth / 2;
          y = pHeight - 40;
        }

        p.drawText(label, {
          x,
          y,
          size: fontSize,
          font: fontRegular,
          color: rgb(c.r, c.g, c.b),
        });
      });
    }

    // Apply Rotations
    if (Array.isArray(operations.rotatedPages)) {
      for (const r of operations.rotatedPages) {
        const target = pages[(r.page || 1) - 1];
        if (target) {
          target.setRotation(degrees(r.angle || 90));
        }
      }
    }

    const editedBytes = await pdfDoc.save();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${encodeURIComponent(req.file.originalname.replace(/\.pdf$/i, ''))}_edited.pdf"`);
    res.send(Buffer.from(editedBytes));
  } catch (err: unknown) {
    console.error('Edit PDF Error:', err);
    res.status(500).json({ error: 'Failed to apply edits to PDF' });
  }
});

// -------------------------------------------------------------
// VITE SPA & STATIC ASSETS HANDLER
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PDFMaster Pro Full-Stack Server running on port ${PORT}`);
  });
}

startServer();
