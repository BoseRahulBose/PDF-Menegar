import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  Type,
  Highlighter,
  Square,
  Circle,
  Image as ImageIcon,
  Hash,
  RotateCw,
  Trash2,
  Download,
  CheckCircle2,
  Sparkles,
  Undo2,
} from 'lucide-react';
import {
  UploadedFileItem,
  EditToolMode,
  PDFAnnotation,
  PageNumberConfig,
} from '../types';
import { FileUploader } from '../components/FileUploader';
import { editPdfApi } from '../utils/apiClient';
import { downloadBlob, triggerConfetti, formatBytes } from '../utils/fileHelpers';

interface EditPDFProps {
  onBack: () => void;
}

export const EditPDF: React.FC<EditPDFProps> = ({ onBack }) => {
  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [activeTool, setActiveTool] = useState<EditToolMode>('text');
  const [selectedColor, setSelectedColor] = useState('#2563eb');
  const [fontSize, setFontSize] = useState(16);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(3);
  const [rotationAngle, setRotationAngle] = useState(0);

  // Annotations state
  const [annotations, setAnnotations] = useState<PDFAnnotation[]>([]);
  const [textInputVal, setTextInputVal] = useState('Approved Document ✓');

  // Page Numbers
  const [pageNumbersConfig, setPageNumbersConfig] = useState<PageNumberConfig>({
    enabled: false,
    position: 'bottom-center',
    format: 'Page {n} of {total}',
    fontSize: 10,
    color: '#475569',
    startPage: 1,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [savedResult, setSavedResult] = useState<{ blob: Blob; filename: string } | null>(null);

  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (activeTool === 'select' || !canvasContainerRef.current) return;

    const rect = canvasContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeTool === 'text') {
      const newAnn: PDFAnnotation = {
        id: `${Date.now()}`,
        type: 'text',
        page: currentPage,
        x,
        y,
        text: textInputVal || 'Sample Text',
        size: fontSize,
        color: selectedColor,
        font: 'Helvetica-Bold',
      };
      setAnnotations([...annotations, newAnn]);
    } else if (activeTool === 'highlight') {
      const newAnn: PDFAnnotation = {
        id: `${Date.now()}`,
        type: 'highlight',
        page: currentPage,
        x: x - 40,
        y: y - 10,
        width: 140,
        height: 20,
        color: '#facc15',
        opacity: 0.4,
      };
      setAnnotations([...annotations, newAnn]);
    } else if (activeTool === 'rectangle') {
      const newAnn: PDFAnnotation = {
        id: `${Date.now()}`,
        type: 'rectangle',
        page: currentPage,
        x: x - 50,
        y: y - 30,
        width: 100,
        height: 60,
        color: selectedColor,
        thickness: 2,
        fill: false,
      };
      setAnnotations([...annotations, newAnn]);
    } else if (activeTool === 'circle') {
      const newAnn: PDFAnnotation = {
        id: `${Date.now()}`,
        type: 'circle',
        page: currentPage,
        x: x - 35,
        y: y - 35,
        width: 70,
        height: 70,
        color: selectedColor,
        thickness: 2,
        fill: false,
      };
      setAnnotations([...annotations, newAnn]);
    }
  };

  const handleAddImageStamp = () => {
    // Generate a clean vector digital seal stamp
    const newAnn: PDFAnnotation = {
      id: `${Date.now()}`,
      type: 'text',
      page: currentPage,
      x: 200,
      y: 350,
      text: '⭐ VERIFIED & SIGNED',
      size: 18,
      color: '#16a34a',
      font: 'Helvetica-Bold',
    };
    setAnnotations([...annotations, newAnn]);
  };

  const handleRotate = () => {
    setRotationAngle((prev) => (prev + 90) % 360);
  };

  const handleUndo = () => {
    setAnnotations((prev) => prev.slice(0, -1));
  };

  const handleClearAll = () => {
    setAnnotations([]);
  };

  const handleExportPDF = async () => {
    if (files.length === 0) return;
    setIsSaving(true);

    try {
      const payload = {
        annotations,
        pageNumbers: pageNumbersConfig.enabled ? pageNumbersConfig : undefined,
        rotatedPages: rotationAngle !== 0 ? [{ page: currentPage, angle: rotationAngle }] : undefined,
      };

      const res = await editPdfApi(files[0].file, payload);
      setSavedResult(res);
      setIsSaving(false);
      triggerConfetti();
    } catch (err) {
      console.error(err);
      setIsSaving(false);
    }
  };

  // If no file uploaded yet, show uploader screen
  if (files.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-4 space-y-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Tools</span>
        </button>

        <div className="text-center max-w-xl mx-auto space-y-2">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Online PDF Editor
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Upload your PDF document to annotate, add text, stamp, highlight, and number pages.
          </p>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
          <FileUploader
            accept=".pdf,application/pdf"
            multiple={false}
            files={files}
            onFilesChange={setFiles}
            title="Upload PDF to Launch Editor"
            subtitle="Click or drag PDF document into workspace"
            sampleFileType="pdf"
            sampleFileName="Contract_Agreement.pdf"
          />
        </div>
      </div>
    );
  }

  // Full Screen Editor Canvas Workspace
  return (
    <div className="flex flex-col h-[calc(100vh-1rem)] bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Top Editor Toolbar */}
      <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Back to Home"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="hidden sm:block">
            <h2 className="text-sm font-bold truncate max-w-xs">{files[0]?.name}</h2>
            <p className="text-[11px] text-slate-400">Visual PDF Editor Active</p>
          </div>
        </div>

        {/* Center Editing Modes */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTool('text')}
            className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTool === 'text'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
            title="Add Text"
          >
            <Type className="w-4 h-4" />
            <span className="hidden md:inline">Text</span>
          </button>

          <button
            onClick={() => setActiveTool('highlight')}
            className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTool === 'highlight'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
            title="Highlight Region"
          >
            <Highlighter className="w-4 h-4" />
            <span className="hidden md:inline">Highlight</span>
          </button>

          <button
            onClick={() => setActiveTool('rectangle')}
            className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTool === 'rectangle'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
            title="Draw Rectangle"
          >
            <Square className="w-4 h-4" />
            <span className="hidden md:inline">Box</span>
          </button>

          <button
            onClick={() => setActiveTool('circle')}
            className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTool === 'circle'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
            title="Draw Circle"
          >
            <Circle className="w-4 h-4" />
            <span className="hidden md:inline">Circle</span>
          </button>

          <button
            onClick={handleAddImageStamp}
            className="p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
            title="Insert Seal Stamp"
          >
            <ImageIcon className="w-4 h-4 text-emerald-500" />
            <span className="hidden md:inline">Seal Stamp</span>
          </button>
        </div>

        {/* Right Actions (Export, Save) */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleRotate}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer border border-slate-200 dark:border-slate-800"
            title="Rotate Page 90°"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          <button
            onClick={handleUndo}
            disabled={annotations.length === 0}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer border border-slate-200 dark:border-slate-800"
            title="Undo Last Action"
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            onClick={handleClearAll}
            disabled={annotations.length === 0}
            className="p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-40 transition-colors cursor-pointer"
            title="Clear All Annotations"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <button
            id="editor-save-pdf-btn"
            onClick={handleExportPDF}
            disabled={isSaving}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 active:scale-98 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isSaving ? 'Processing...' : 'Apply & Save'}</span>
          </button>
        </div>
      </header>

      {/* Editor Sub-Bar for Controls */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0">
        {activeTool === 'text' && (
          <div className="flex items-center gap-2">
            <span>Text Content:</span>
            <input
              type="text"
              value={textInputVal}
              onChange={(e) => setTextInputVal(e.target.value)}
              className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs w-48 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Click to place text"
            />
            <span>Size:</span>
            <select
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            >
              <option value="12">12 pt</option>
              <option value="14">14 pt</option>
              <option value="16">16 pt</option>
              <option value="20">20 pt</option>
              <option value="24">24 pt</option>
            </select>
          </div>
        )}

        <div className="flex items-center gap-2">
          <span>Color:</span>
          {['#2563eb', '#16a34a', '#dc2626', '#d97706', '#9333ea', '#0f172a'].map((c) => (
            <button
              key={c}
              onClick={() => setSelectedColor(c)}
              className={`w-5 h-5 rounded-full border-2 transition-transform cursor-pointer ${
                selectedColor === c ? 'scale-125 border-slate-900 dark:border-white' : 'border-transparent'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        {/* Page Numbering Toggle */}
        <div className="flex items-center gap-2 border-l border-slate-200 dark:border-slate-800 pl-4">
          <label className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={pageNumbersConfig.enabled}
              onChange={(e) =>
                setPageNumbersConfig({ ...pageNumbersConfig, enabled: e.target.checked })
              }
              className="rounded text-blue-600 focus:ring-0"
            />
            <Hash className="w-3.5 h-3.5 text-blue-500" />
            <span>Add Page Numbers</span>
          </label>

          {pageNumbersConfig.enabled && (
            <select
              value={pageNumbersConfig.position}
              onChange={(e) =>
                setPageNumbersConfig({
                  ...pageNumbersConfig,
                  position: e.target.value as PageNumberConfig['position'],
                })
              }
              className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            >
              <option value="bottom-center">Bottom Center</option>
              <option value="bottom-right">Bottom Right</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="top-center">Top Center</option>
              <option value="top-right">Top Right</option>
            </select>
          )}
        </div>

        <div className="ml-auto text-[11px] text-slate-400 flex items-center gap-2">
          <span>Click anywhere on page to place active tool</span>
        </div>
      </div>

      {/* Editor Main Canvas Area */}
      <div className="flex-1 overflow-auto p-8 flex items-center justify-center relative">
        {/* PDF Page Canvas Sheet */}
        <div
          ref={canvasContainerRef}
          onClick={handleCanvasClick}
          className="relative bg-white text-slate-900 shadow-2xl rounded-lg border border-slate-300 w-[560px] h-[780px] p-8 transition-transform cursor-crosshair select-none"
          style={{ transform: `rotate(${rotationAngle}deg)` }}
        >
          {/* Simulated PDF Background Content */}
          <div className="space-y-4 pointer-events-none opacity-80">
            <div className="flex justify-between border-b pb-3 border-slate-200">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                PDF DOCUMENT PREVIEW
              </span>
              <span className="text-xs text-slate-400">Page {currentPage} of {totalPages}</span>
            </div>

            <h2 className="text-xl font-bold text-slate-800 pt-2">
              {files[0]?.name.replace(/\.[^/.]+$/, '')}
            </h2>

            <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
              <p>
                1. <strong>Purpose & Scope</strong>: This document is loaded in the interactive PDFMaster Pro visual editor canvas. You can add text annotations, highlight key lines, draw bounding boxes, stamp digital seals, and insert sequential page numbers.
              </p>
              <p>
                2. <strong>Compliance</strong>: All modifications are vectorized and rendered to ISO standard PDF dimensions without raster blurring.
              </p>
              <p>
                3. <strong>Signature & Approvals</strong>: Click anywhere on this page canvas to place text stamps or highlight sections.
              </p>
            </div>

            <div className="pt-8 border-t border-slate-100 grid grid-cols-2 gap-4 text-[11px] text-slate-500">
              <div>
                <p className="font-semibold text-slate-700">Client Signature:</p>
                <div className="h-10 border-b border-dashed border-slate-300 mt-2" />
              </div>
              <div>
                <p className="font-semibold text-slate-700">Date Verified:</p>
                <p className="mt-2 text-slate-800 font-mono">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Render Active Annotations on Top of Canvas */}
          {annotations
            .filter((a) => a.page === currentPage)
            .map((ann) => {
              if (ann.type === 'text') {
                return (
                  <div
                    key={ann.id}
                    className="absolute font-bold pointer-events-none"
                    style={{
                      left: `${ann.x}px`,
                      top: `${ann.y}px`,
                      color: ann.color,
                      fontSize: `${ann.size}px`,
                      textShadow: '0 1px 2px rgba(0,0,0,0.1)',
                    }}
                  >
                    {ann.text}
                  </div>
                );
              }
              if (ann.type === 'highlight') {
                return (
                  <div
                    key={ann.id}
                    className="absolute pointer-events-none rounded-xs"
                    style={{
                      left: `${ann.x}px`,
                      top: `${ann.y}px`,
                      width: `${ann.width}px`,
                      height: `${ann.height}px`,
                      backgroundColor: ann.color,
                      opacity: ann.opacity,
                    }}
                  />
                );
              }
              if (ann.type === 'rectangle') {
                return (
                  <div
                    key={ann.id}
                    className="absolute pointer-events-none rounded-md"
                    style={{
                      left: `${ann.x}px`,
                      top: `${ann.y}px`,
                      width: `${ann.width}px`,
                      height: `${ann.height}px`,
                      border: `${ann.thickness}px solid ${ann.color}`,
                    }}
                  />
                );
              }
              if (ann.type === 'circle') {
                return (
                  <div
                    key={ann.id}
                    className="absolute pointer-events-none rounded-full"
                    style={{
                      left: `${ann.x}px`,
                      top: `${ann.y}px`,
                      width: `${ann.width}px`,
                      height: `${ann.height}px`,
                      border: `${ann.thickness}px solid ${ann.color}`,
                    }}
                  />
                );
              }
              return null;
            })}

          {/* Render Page Number on Canvas Preview if Enabled */}
          {pageNumbersConfig.enabled && (
            <div
              className={`absolute text-slate-500 font-mono text-[10px] ${
                pageNumbersConfig.position.includes('bottom') ? 'bottom-4' : 'top-4'
              } ${
                pageNumbersConfig.position.includes('center')
                  ? 'left-1/2 -translate-x-1/2'
                  : pageNumbersConfig.position.includes('left')
                  ? 'left-8'
                  : 'right-8'
              }`}
            >
              {pageNumbersConfig.format
                .replace('{n}', `${currentPage}`)
                .replace('{total}', `${totalPages}`)}
            </div>
          )}
        </div>
      </div>

      {/* Save / Export Modal overlay */}
      {savedResult && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full p-8 rounded-3xl glass-card border border-emerald-200 dark:border-emerald-900 shadow-2xl bg-white dark:bg-slate-900 text-center space-y-6 animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                PDF Edits Saved!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {savedResult.filename} ({formatBytes(savedResult.blob.size)}) has all annotations applied.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => downloadBlob(savedResult.blob, savedResult.filename)}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Edited PDF</span>
              </button>

              <button
                onClick={() => setSavedResult(null)}
                className="w-full py-3 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-xs transition-colors cursor-pointer"
              >
                Continue Editing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
