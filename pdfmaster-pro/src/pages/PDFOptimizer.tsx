import React, { useState } from 'react';
import { Download, RefreshCw, Sparkles, CheckCircle2, Sliders } from 'lucide-react';
import { UploadedFileItem } from '../types';
import { ToolLayout } from '../components/ToolLayout';
import { FileUploader } from '../components/FileUploader';
import { ProgressBar } from '../components/ProgressBar';
import { optimizePdfApi } from '../utils/apiClient';
import { downloadBlob, triggerConfetti, formatBytes } from '../utils/fileHelpers';

export const PDFOptimizer: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [preset, setPreset] = useState<'high-quality' | 'balanced' | 'small-size'>('balanced');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState('');
  const [result, setResult] = useState<{
    blob: Blob;
    filename: string;
    originalSize: number;
    finalSize: number;
    savedPercentage: number;
  } | null>(null);

  const handleOptimize = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setProgress(20);
    setStageText('Inspecting embedded resources and cleaning unused xrefs...');

    try {
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 85 ? prev + 15 : prev));
      }, 190);

      setStageText('Optimizing object tables and compressing metadata...');
      const res = await optimizePdfApi(files[0].file, preset);
      clearInterval(interval);

      setProgress(100);
      setStageText('PDF Optimization complete!');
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
      toolId="pdf-optimizer"
      onBack={onBack}
      tips={[
        'Removes unreferenced object streams and stale bookmarks.',
        'High-Quality preserves 300+ DPI suitable for professional publishing.',
        'Small-Size is ideal for fast web loading and bandwidth-friendly viewing.',
      ]}
      faqs={[
        {
          question: 'What is the difference between Compress and Optimize?',
          answer: 'Optimizer applies deep structural cleanup (metadata pruning, stream deduplication, font subsetting) alongside vector compression.',
        },
      ]}
    >
      <div className="space-y-6">
        {!result && !isProcessing && (
          <>
            <FileUploader
              accept=".pdf,application/pdf"
              multiple={false}
              files={files}
              onFilesChange={setFiles}
              title="Drag & Drop PDF to Optimize"
              subtitle="Fine-tune document streams & metadata"
              sampleFileType="pdf"
              sampleFileName="Architecture_Blueprints.pdf"
            />

            {files.length > 0 && (
              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Optimization Target Profile
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setPreset('high-quality')}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        preset === 'high-quality'
                          ? 'border-amber-500 bg-amber-50/80 dark:bg-amber-950/60 shadow-xs'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold text-sm text-slate-900 dark:text-white">High Quality (Print)</div>
                      <div className="text-xs text-slate-500 mt-0.5">Retains ultra-sharp DPI</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreset('balanced')}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        preset === 'balanced'
                          ? 'border-amber-500 bg-amber-50/80 dark:bg-amber-950/60 shadow-xs'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold text-sm text-slate-900 dark:text-white">Balanced Profile</div>
                      <div className="text-xs text-slate-500 mt-0.5">Universal desktop & mobile</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreset('small-size')}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        preset === 'small-size'
                          ? 'border-amber-500 bg-amber-50/80 dark:bg-amber-950/60 shadow-xs'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold text-sm text-slate-900 dark:text-white">Fast Web View</div>
                      <div className="text-xs text-slate-500 mt-0.5">Maximum byte reduction</div>
                    </button>
                  </div>
                </div>

                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    id="optimize-pdf-submit-btn"
                    onClick={handleOptimize}
                    className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white font-bold text-sm shadow-lg shadow-amber-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Sliders className="w-4 h-4" />
                    <span>Optimize PDF Assets</span>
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
            stageName="Structural Optimizer Engine"
          />
        )}

        {result && (
          <div className="p-8 rounded-2xl glass-card border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/20 text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Optimization Complete!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Reduced by {result.savedPercentage}% ({formatBytes(result.originalSize)} ➔ {formatBytes(result.finalSize)})
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                id="download-optimized-pdf-btn"
                onClick={handleDownload}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Optimized PDF</span>
              </button>

              <button
                type="button"
                id="optimize-another-btn"
                onClick={handleReset}
                className="px-6 py-3.5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm transition-all cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Optimize Another</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};
