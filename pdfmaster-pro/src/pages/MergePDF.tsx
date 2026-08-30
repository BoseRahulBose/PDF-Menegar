import React, { useState } from 'react';
import { Download, RefreshCw, Sparkles, CheckCircle2, ArrowUp, ArrowDown } from 'lucide-react';
import { UploadedFileItem } from '../types';
import { ToolLayout } from '../components/ToolLayout';
import { FileUploader } from '../components/FileUploader';
import { ProgressBar } from '../components/ProgressBar';
import { mergePdfsApi } from '../utils/apiClient';
import { downloadBlob, triggerConfetti, formatBytes } from '../utils/fileHelpers';

export const MergePDF: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState('');
  const [result, setResult] = useState<{ blob: Blob; filename: string } | null>(null);

  const moveFile = (index: number, direction: 'up' | 'down') => {
    const newFiles = [...files];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newFiles.length) return;
    const [moved] = newFiles.splice(index, 1);
    newFiles.splice(targetIndex, 0, moved);
    setFiles(newFiles);
  };

  const handleMerge = async () => {
    if (files.length < 2) return;
    setIsProcessing(true);
    setProgress(20);
    setStageText('Reading PDF catalogues and page trees...');

    try {
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 85 ? prev + 15 : prev));
      }, 180);

      const rawFiles = files.map((f) => f.file);
      setStageText('Merging and assembling unified PDF streams...');
      const res = await mergePdfsApi(rawFiles);
      clearInterval(interval);

      setProgress(100);
      setStageText('PDF files combined successfully!');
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
      toolId="merge-pdf"
      onBack={onBack}
      tips={[
        'Upload 2 or more PDF documents to combine into one.',
        'Use the Up and Down arrow buttons to easily adjust the order of pages.',
        'Total page count and original formatting are preserved.',
      ]}
      faqs={[
        {
          question: 'Can I reorder PDF files before merging?',
          answer: 'Yes! You can reorder the documents in the list above using the arrow controls before clicking Merge.',
        },
      ]}
    >
      <div className="space-y-6">
        {!result && !isProcessing && (
          <>
            <FileUploader
              accept=".pdf,application/pdf"
              multiple={true}
              maxFiles={15}
              files={files}
              onFilesChange={setFiles}
              title="Drag & Drop Multiple PDF Files"
              subtitle="Select 2 or more PDF files to combine"
              sampleFileType="pdf"
              sampleFileName="Document_Part_1.pdf"
            />

            {/* Custom Reordering Bar */}
            {files.length > 1 && (
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Document Merge Order
                </span>
                <div className="space-y-2">
                  {files.map((file, idx) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400 font-bold flex items-center justify-center text-xs">
                          {idx + 1}
                        </span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-xs">
                          {file.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveFile(idx, 'up')}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                          title="Move up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveFile(idx, 'down')}
                          disabled={idx === files.length - 1}
                          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                          title="Move down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {files.length >= 2 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  id="merge-pdfs-submit-btn"
                  onClick={handleMerge}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-purple-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Merge {files.length} PDF Files</span>
                </button>
              </div>
            )}
          </>
        )}

        {isProcessing && (
          <ProgressBar
            progress={progress}
            statusText={stageText}
            stageName="PDF Assembler Engine"
          />
        )}

        {result && (
          <div className="p-8 rounded-2xl glass-card border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/20 text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                PDFs Merged Successfully!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {result.filename} ({formatBytes(result.blob.size)}) is compiled and ready.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                id="download-merged-pdf-btn"
                onClick={handleDownload}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Merged PDF</span>
              </button>

              <button
                type="button"
                id="merge-another-btn"
                onClick={handleReset}
                className="px-6 py-3.5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm transition-all cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Merge Another</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};
