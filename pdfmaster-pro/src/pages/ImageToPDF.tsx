import React, { useState } from 'react';
import { Download, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { UploadedFileItem } from '../types';
import { ToolLayout } from '../components/ToolLayout';
import { FileUploader } from '../components/FileUploader';
import { ProgressBar } from '../components/ProgressBar';
import { imagesToPdfApi } from '../utils/apiClient';
import { downloadBlob, triggerConfetti, formatBytes } from '../utils/fileHelpers';

export const ImageToPDF: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [pageSize, setPageSize] = useState<'A4' | 'Letter' | 'A3'>('A4');
  const [orientation, setOrientation] = useState<'Portrait' | 'Landscape'>('Portrait');
  const [margin, setMargin] = useState<'none' | 'small' | 'large'>('small');
  const [fit, setFit] = useState<'contain' | 'cover' | 'stretch'>('contain');

  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState('');
  const [result, setResult] = useState<{ blob: Blob; filename: string } | null>(null);

  const handleConvert = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setProgress(20);
    setStageText('Loading and parsing image pixel dimensions...');

    try {
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 85 ? prev + 15 : prev));
      }, 180);

      const rawFiles = files.map((f) => f.file);
      setStageText('Embedding raster images into vector PDF pages...');
      const res = await imagesToPdfApi(rawFiles, {
        pageSize,
        orientation,
        margin,
        fit,
      });
      clearInterval(interval);

      setProgress(100);
      setStageText('Image to PDF compilation complete!');
      setResult(res);
      setIsProcessing(false);
      triggerConfetti();
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
    }
  };

  const handleDownload = () => {
    if (result) {
      downloadBlob(result.blob, result.filename);
    }
  };

  const handleReset = () => {
    setFiles([]);
    setResult(null);
    setProgress(0);
    setIsProcessing(false);
  };

  return (
    <ToolLayout
      toolId="image-to-pdf"
      onBack={onBack}
      tips={[
        'Accepts JPG, PNG, and WEBP images.',
        'Upload multiple photos to generate a multi-page PDF album or catalog.',
        'Configure custom margins and orientation to suit presentations.',
      ]}
      faqs={[
        {
          question: 'Can I combine multiple photos into a single PDF?',
          answer: 'Yes! Select multiple images; each image will be converted into sequential pages in the output PDF.',
        },
      ]}
    >
      <div className="space-y-6">
        {!result && !isProcessing && (
          <>
            <FileUploader
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              multiple={true}
              maxFiles={20}
              files={files}
              onFilesChange={setFiles}
              title="Drag & Drop Images (JPG, PNG, WEBP)"
              subtitle="Convert photos into a clean PDF document"
              sampleFileType="image"
              sampleFileName="Project_Slide_Scan.jpg"
            />

            {files.length > 0 && (
              <div className="space-y-4 pt-2">
                {/* Page Layout Controls */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold">
                  <div>
                    <span className="text-slate-500 uppercase tracking-wider block mb-1.5">
                      Page Size
                    </span>
                    <select
                      value={pageSize}
                      onChange={(e) => setPageSize(e.target.value as 'A4' | 'Letter' | 'A3')}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      <option value="A4">A4 (Standard 210 x 297 mm)</option>
                      <option value="Letter">US Letter (8.5 x 11 in)</option>
                      <option value="A3">A3 (Large 297 x 420 mm)</option>
                    </select>
                  </div>

                  <div>
                    <span className="text-slate-500 uppercase tracking-wider block mb-1.5">
                      Orientation
                    </span>
                    <select
                      value={orientation}
                      onChange={(e) => setOrientation(e.target.value as 'Portrait' | 'Landscape')}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      <option value="Portrait">Portrait (Vertical)</option>
                      <option value="Landscape">Landscape (Horizontal)</option>
                    </select>
                  </div>

                  <div>
                    <span className="text-slate-500 uppercase tracking-wider block mb-1.5">
                      Margins
                    </span>
                    <select
                      value={margin}
                      onChange={(e) => setMargin(e.target.value as 'none' | 'small' | 'large')}
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      <option value="none">No Margin (Full Bleed)</option>
                      <option value="small">Small Margin (Clean)</option>
                      <option value="large">Large Margin (Framed)</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    id="convert-images-btn"
                    onClick={handleConvert}
                    className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 hover:from-rose-700 hover:to-purple-700 text-white font-bold text-sm shadow-lg shadow-rose-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Create PDF from {files.length} Image{files.length > 1 ? 's' : ''}</span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {isProcessing && (
          <ProgressBar
            progress={progress}
            statusText={stageText}
            stageName="Image to PDF Engine"
          />
        )}

        {result && (
          <div className="p-8 rounded-2xl glass-card border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/20 text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                PDF Album Created!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {result.filename} ({formatBytes(result.blob.size)}) contains all uploaded photos.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                id="download-image-pdf-btn"
                onClick={handleDownload}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Generated PDF</span>
              </button>

              <button
                type="button"
                id="convert-more-images-btn"
                onClick={handleReset}
                className="px-6 py-3.5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm transition-all cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Convert More Images</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};
