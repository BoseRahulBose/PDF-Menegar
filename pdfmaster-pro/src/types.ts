export type ToolId =
  | 'word-to-pdf'
  | 'pdf-to-word'
  | 'edit-pdf'
  | 'merge-pdf'
  | 'compress-pdf'
  | 'pdf-optimizer'
  | 'image-to-pdf';

export interface ToolDefinition {
  id: ToolId;
  name: string;
  shortDesc: string;
  longDesc?: string;
  icon: string;
  badge?: string;
  popular?: boolean;
  color: string;
  lightBg: string;
  category: 'convert' | 'edit' | 'organize' | 'optimize';
  accept: string;
  outputFormat: string;
}

export interface UploadedFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  previewUrl?: string;
  pageCount?: number;
  rotation?: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

// PDF Editing Structures
export type EditToolMode =
  | 'select'
  | 'text'
  | 'draw'
  | 'highlight'
  | 'rectangle'
  | 'circle'
  | 'image'
  | 'page-numbers';

export interface ColorRGB {
  r: number;
  g: number;
  b: number;
}

export interface PDFTextAnnotation {
  id: string;
  type: 'text';
  page: number;
  x: number;
  y: number;
  text: string;
  size: number;
  color: string;
  font: string;
  opacity?: number;
}

export interface PDFDrawAnnotation {
  id: string;
  type: 'draw';
  page: number;
  points: { x: number; y: number }[];
  color: string;
  thickness: number;
  opacity?: number;
}

export interface PDFShapeAnnotation {
  id: string;
  type: 'rectangle' | 'circle';
  page: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  thickness: number;
  fill?: boolean;
  opacity?: number;
}

export interface PDFHighlightAnnotation {
  id: string;
  type: 'highlight';
  page: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  opacity: number;
}

export interface PDFImageAnnotation {
  id: string;
  type: 'image';
  page: number;
  x: number;
  y: number;
  width: number;
  height: number;
  dataUrl: string;
  opacity?: number;
}

export type PDFAnnotation =
  | PDFTextAnnotation
  | PDFDrawAnnotation
  | PDFShapeAnnotation
  | PDFHighlightAnnotation
  | PDFImageAnnotation;

export interface PageNumberConfig {
  enabled: boolean;
  position: 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right';
  format: 'Page {n} of {total}' | '{n} / {total}' | 'Page {n}' | '{n}';
  fontSize: number;
  color: string;
  startPage: number;
}

export interface PDFEditOperationsPayload {
  annotations: PDFAnnotation[];
  pageNumbers?: PageNumberConfig;
  deletedPages?: number[];
  rotatedPages?: { page: number; angle: number }[];
  pageOrder?: number[];
}

export interface ConversionStats {
  originalSize: number;
  newSize: number;
  savedPercentage: number;
  pagesCount: number;
  timeTakenMs?: number;
}
