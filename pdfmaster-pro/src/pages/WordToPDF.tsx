import React, { useState } from 'react';
import { Download, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { UploadedFileItem } from '../types';
import { ToolLayout } from '../components/ToolLayout';
import { FileUploader } from '../components/FileUploader';
import { ProgressBar } from '../components/ProgressBar';
import { convertWordToPdfApi } from '../utils/apiClient';
import { downloadBlob, triggerConfetti, formatBytes } from '../utils/fileHelpers';

export const WordToPDF: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageText, setStageText] = useState('');
  const [result, setResult] = useState<{ blob: Blob; filename: string } | null>(null);

  const handleConvert = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setProgress(15);
    setStageText('Uploading Word document to conversion stream...');

    try {
      const interval = setInterval(() => {
        setProgress((prev) => (prev < 85 ? prev + 15 : prev));
      }, 200);

      setStageText('Parsing document structure, styles, and typography...');
      const res = await convertWordToPdfApi(files[0].file);
      clearInterval(interval);

      setProgress(100);
      setStageText('PDF generated successfully!');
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
      toolId="word-to-pdf"
      onBack={onBack}
      tips={[
        'Supports all modern .docx as well as legacy .doc Word formats.',
        'Tables, embedded images, headers, footers, and hyperlinks are preserved.',
        'No registration or watermark added to output files.',
        'Processed instantly with high-fidelity formatting.',
      ]}
      faqs={[
        {
          question: 'Will formatting and tables look identical?',
          answer: 'Yes. Our converter maintains text alignment, header hierarchies, margins, and standard embedded media.',
        },
        {
          question: 'Is there a limit on Word file size?',
          answer: 'You can upload documents up to 50MB with dozens of pages effortlessly.',
        },
      ]}
    >
      <div className="space-y-6">
        {!result && !isProcessing && (
          <>
            <FileUploader
              accept=".docx,.doc,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword"
              multiple={false}
              files={files}
              onFilesChange={setFiles}
              title="Drag & Drop your Word Document"
              subtitle="Supports .docx and .doc formats"
              sampleFileType="doc"
              sampleFileName="Quarterly_Financial_Report.docx"
            />

            {files.length > 0 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  id="convert-word-btn"
                  onClick={handleConvert}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-sm shadow-lg shadow-blue-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Convert to PDF</span>
                </button>
              </div>
            )}
          </>
        )}

        {isProcessing && (
          <ProgressBar
            progress={progress}
            statusText={stageText}
            stageName="Word to PDF Pipeline"
          />
        )}

        {result && (
          <div className="p-8 rounded-2xl glass-card border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20 dark:bg-emerald-950/20 text-center space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Conversion Successful!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {result.filename} ({formatBytes(result.blob.size)}) is ready for download.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                id="download-converted-pdf-btn"
                onClick={handleDownload}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF File</span>
              </button>

              <button
                type="button"
                id="convert-another-btn"
                onClick={handleReset}
                className="px-6 py-3.5 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold text-sm transition-all cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Convert Another</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  );
};
