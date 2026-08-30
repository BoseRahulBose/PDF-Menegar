import confetti from 'canvas-confetti';
import { ToolDefinition } from '../types';

export const TOOLS_LIST: ToolDefinition[] = [
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    shortDesc: 'Convert DOC and DOCX Word documents into polished PDFs seamlessly.',
    longDesc: 'Transform Microsoft Word documents (.docx, .doc) into high-fidelity PDF documents with preserved fonts, images, tables, and exact page layouts.',
    icon: 'FileText',
    badge: 'Popular',
    popular: true,
    color: 'from-blue-600 to-cyan-600',
    lightBg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400',
    category: 'convert',
    accept: '.docx,.doc,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword',
    outputFormat: 'PDF',
  },
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    shortDesc: 'Convert PDF files into fully editable DOCX Word documents.',
    longDesc: 'Extract all paragraphs, headers, and text formatting from your PDF files into clean, editable Microsoft Word (.docx) documents.',
    icon: 'FileType',
    badge: 'High Accuracy',
    popular: true,
    color: 'from-indigo-600 to-blue-500',
    lightBg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400',
    category: 'convert',
    accept: '.pdf,application/pdf',
    outputFormat: 'DOCX',
  },
  {
    id: 'edit-pdf',
    name: 'Edit PDF Online',
    shortDesc: 'Add text, signatures, annotations, highlights, shapes, and page numbers.',
    longDesc: 'Complete in-browser PDF editor. Add custom text, signatures, highlight important passages, draw freehand lines, stamp images, and number your pages with pixel precision.',
    icon: 'Edit3',
    badge: 'Full Suite',
    popular: true,
    color: 'from-violet-600 to-purple-600',
    lightBg: 'bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400',
    category: 'edit',
    accept: '.pdf,application/pdf',
    outputFormat: 'PDF',
  },
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    shortDesc: 'Combine multiple PDF documents into a single organized file.',
    longDesc: 'Upload multiple PDF files, reorder pages or documents easily with drag-and-drop, and merge them into one cohesive PDF file in seconds.',
    icon: 'Layers',
    badge: 'Fast Merge',
    popular: true,
    color: 'from-purple-600 to-pink-600',
    lightBg: 'bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400',
    category: 'organize',
    accept: '.pdf,application/pdf',
    outputFormat: 'PDF',
  },
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    shortDesc: 'Reduce PDF file size without sacrificing readability or sharpness.',
    longDesc: 'Optimize and compress bulky PDF files. Choose between Low, Medium, and High compression modes to achieve up to 85% file reduction for easy emailing.',
    icon: 'Minimize2',
    badge: 'Up to -85%',
    popular: true,
    color: 'from-emerald-600 to-teal-600',
    lightBg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400',
    category: 'optimize',
    accept: '.pdf,application/pdf',
    outputFormat: 'PDF',
  },
  {
    id: 'pdf-optimizer',
    name: 'PDF Optimizer',
    shortDesc: 'Fine-tune document DPI, metadata, and structural assets.',
    longDesc: 'Advanced PDF optimization engine. Clean unnecessary metadata, stream compress objects, and tune image resolution for archiving, web, or print.',
    icon: 'Sliders',
    badge: 'Pro Engine',
    color: 'from-amber-600 to-orange-600',
    lightBg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400',
    category: 'optimize',
    accept: '.pdf,application/pdf',
    outputFormat: 'PDF',
  },
  {
    id: 'image-to-pdf',
    name: 'Image to PDF',
    shortDesc: 'Convert JPG, PNG, and WEBP photos into a polished PDF document.',
    longDesc: 'Turn photos, scans, and graphic receipts into clean PDF pages. Customize page size (A4, Letter, A3), orientation, margins, and fitting modes.',
    icon: 'Image',
    badge: 'Multi-Image',
    color: 'from-rose-600 to-red-600',
    lightBg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400',
    category: 'convert',
    accept: '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp',
    outputFormat: 'PDF',
  },
];

export function formatBytes(bytes: number, decimals = 1): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export function triggerConfetti() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#2563eb', '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'],
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

export function hexToRgb01(hex: string): { r: number; g: number; b: number } {
  let clean = hex.replace('#', '');
  if (clean.length === 3) {
    clean = clean.split('').map(c => c + c).join('');
  }
  const num = parseInt(clean, 16);
  if (isNaN(num)) return { r: 0.1, g: 0.1, b: 0.1 };
  return {
    r: ((num >> 16) & 255) / 255,
    g: ((num >> 8) & 255) / 255,
    b: (num & 255) / 255,
  };
}

export function createMockFile(name: string, type: string, sizeBytes: number): File {
  const content = `Mock sample binary content for ${name} generated for testing.`;
  const blob = new Blob([content], { type });
  return new File([blob], name, { type, lastModified: Date.now() });
}
