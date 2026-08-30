import React, { useState } from 'react';
import { Download, RefreshCw, Sparkles, CheckCircle2, TrendingDown } from 'lucide-react';
import { UploadedFileItem } from '../types';
import { ToolLayout } from '../components/ToolLayout';
import { FileUploader } from '../components/FileUploader';
import { ProgressBar } from '../components/ProgressBar';
import { compressPdfApi } from '../utils/apiClient';
import { downloadBlob, triggerConfetti, formatBytes } from '../utils/fileHelpers';

export const CompressPDF: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [mode, setMode] = useState<'low' | 'medium' | 'high'>('medium');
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

  const handleCompress = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setProgress(20);
    setStageText('Analyzing PDF streams and font dictionary...');

    try {
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 85 ? prev + 15 : prev));
      }, 190);

      setStageText('Compressing object streams and optimizing vectors...');
      const res = await compressPdfApi(files[0].file, mode);
      clearInterval(interval);

      setProgress(100);
      setStageText('Compression complete!');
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
      toolId="compress-pdf"
      onBack={onBack}
      tips={[
        'Medium compression is best for regular emailing and uploading.',
        'High compression maximizes size reduction while maintaining clear text.',
        'Low compression keeps near 100% original graphic quality for print.',
      ]}
      faqs={[
        {
          question: 'Does compression degrade document text readability?',
          answer: 'No. Text characters and fonts remain sharp vector outlines; only embedded raster graphics and structural metadata streams are optimized.',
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
              title="Drag & Drop PDF to Compress"
              subtitle="Reduce file size by up to 85%"
              sampleFileType="pdf"
              sampleFileName="Annual_Budget_Presentation.pdf"
            />

            {files.length > 0 && (
              <div className="space-y-4 pt-2">
                {/* Compression Level Selector */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Select Compression Level
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setMode('low')}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        mode === 'low'
                          ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 shadow-xs'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold text-sm text-slate-900 dark:text-white">Low Compression</div>
                      <div className="text-xs text-slate-500 mt-0.5">High Quality (~35% reduction)</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMode('medium')}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        mode === 'medium'
                          ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 shadow-xs'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold text-sm text-slate-900 dark:text-white">Medium (Recommended)</div>
                      <div className="text-xs text-slate-500 mt-0.5">Balanced Quality (~55% reduction)</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMode('high')}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        mode === 'high'
                          ? 'border-blue-500 bg-blue-50/80 dark:bg-blue-950/60 shadow-xs'
                          : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="font-bold text-sm text-slate-900 dark:text-white">High Compression</div>
                      <div className="text-xs text-slate-500 mt-0.5">Smallest File (~75% reduction)</div>
                    </button>
                  </div>
                </div>

                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    id="compress-pdf-submit-btn"
                    onClick={handleCompress}
                    className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Compress PDF Now</span>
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
            stageName="Stream Compression Pipeline"
          />
        )}

        {result && (
          <div className="p-8 rounded-2xl glass-card border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/20 text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
              <TrendingDown className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Saved {result.savedPercentage}% File Size!
              </h3>
              <div className="flex items-center justify-center gap-4 text-xs font-mono text-slate-600 dark:text-slate-300">
                <span>Original: {formatBytes(result.originalSize)}</span>
                <span>➔</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  Compressed: {formatBytes(result.finalSize)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                id="download-compressed-pdf-btn"
                onClick={handleDownload}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Compressed PDF</span>
              </button>

              <button
                type="button"
                id="compress-another-btn"
                onClick={handleReset}
                className="px-6 py-3.5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm transition-all cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Compress Another</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};
