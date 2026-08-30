import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  X,
  AlertCircle,
  FileText,
  FileSpreadsheet,
  Image as ImageIcon,
  CheckCircle2,
  Sparkles,
  Plus,
} from 'lucide-react';
import { UploadedFileItem } from '../types';
import { formatBytes, createMockFile } from '../utils/fileHelpers';

interface FileUploaderProps {
  accept: string;
  multiple?: boolean;
  maxFiles?: number;
  files: UploadedFileItem[];
  onFilesChange: (files: UploadedFileItem[]) => void;
  title?: string;
  subtitle?: string;
  sampleFileType?: 'doc' | 'pdf' | 'image';
  sampleFileName?: string;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
  accept,
  multiple = false,
  maxFiles = 10,
  files,
  onFilesChange,
  title = 'Drag & Drop your files here',
  subtitle = 'or click to browse from your computer',
  sampleFileType = 'pdf',
  sampleFileName = 'Sample_Document.pdf',
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFiles = (newFiles: FileList | File[]) => {
    setErrorMsg(null);
    const validItems: UploadedFileItem[] = [];
    const fileArray = Array.from(newFiles);

    if (!multiple && fileArray.length > 1) {
      setErrorMsg('Only 1 file is accepted for this tool. First file selected.');
    }

    const filesToProcess = multiple ? fileArray.slice(0, maxFiles - files.length) : [fileArray[0]];

    for (const file of filesToProcess) {
      if (!file) continue;

      // 50MB max file size
      if (file.size > 50 * 1024 * 1024) {
        setErrorMsg(`"${file.name}" exceeds maximum allowed file size of 50MB.`);
        continue;
      }

      const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
      const previewUrl = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;

      validItems.push({
        id,
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        previewUrl,
        pageCount: Math.floor(Math.random() * 8) + 1,
      });
    }

    if (multiple) {
      onFilesChange([...files, ...validItems]);
    } else {
      if (validItems.length > 0) {
        onFilesChange([validItems[0]]);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const handleRemoveFile = (id: string) => {
    const updated = files.filter((f) => f.id !== id);
    onFilesChange(updated);
  };

  const handleLoadSample = (e: React.MouseEvent) => {
    e.stopPropagation();
    let type = 'application/pdf';
    let name = sampleFileName;
    let size = 1024 * 1024 * 2.4; // 2.4 MB

    if (sampleFileType === 'doc') {
      type = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      name = name.endsWith('.docx') ? name : 'Annual_Quarterly_Report.docx';
      size = 1024 * 780;
    } else if (sampleFileType === 'image') {
      type = 'image/jpeg';
      name = name.endsWith('.jpg') ? name : 'HighRes_Presentation_Slide.jpg';
      size = 1024 * 1024 * 1.8;
    }

    const mock = createMockFile(name, type, size);
    processFiles([mock]);
  };

  const getFileIcon = (fileName: string, type: string) => {
    if (type.startsWith('image/') || fileName.match(/\.(jpg|jpeg|png|webp)$/i)) {
      return <ImageIcon className="w-5 h-5 text-rose-500" />;
    }
    if (fileName.match(/\.(doc|docx)$/i)) {
      return <FileSpreadsheet className="w-5 h-5 text-blue-500" />;
    }
    return <FileText className="w-5 h-5 text-red-500" />;
  };

  return (
    <div className="w-full space-y-4">
      {/* Hidden native input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileInputChange}
        className="hidden"
        id="file-upload-input"
      />

      {/* Main Drag & Drop Zone */}
      <div
        id="drag-drop-zone"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all duration-300 cursor-pointer ${
          isDragging
            ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/40 scale-[1.01] shadow-xl shadow-blue-500/10'
            : 'border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-slate-900/40 hover:border-blue-400 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 shadow-sm'
        }`}
      >
        <div className="flex flex-col items-center justify-center max-w-md mx-auto space-y-4">
          <div
            className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-transform duration-300 ${
              isDragging
                ? 'bg-blue-600 text-white scale-110 shadow-lg shadow-blue-500/30'
                : 'bg-gradient-to-tr from-blue-500/10 to-indigo-500/20 dark:from-blue-500/20 dark:to-indigo-500/30 text-blue-600 dark:text-blue-400'
            }`}
          >
            <UploadCloud className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              id="choose-files-btn"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-semibold shadow-md shadow-blue-500/20 hover:shadow-lg transition-all cursor-pointer"
            >
              Choose {multiple ? 'Files' : 'File'}
            </button>

            <button
              type="button"
              id="load-sample-btn"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Try Demo Sample</span>
            </button>
          </div>

          <div className="pt-2 text-xs text-slate-400 flex items-center justify-center gap-2">
            <span>Accepted formats: {accept.replace(/application\/[a-z0-9.-]+/gi, '').replace(/,/g, ' ')}</span>
            <span>•</span>
            <span>Max size: 50MB</span>
          </div>
        </div>
      </div>

      {/* Error Message banner */}
      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm flex items-center gap-2 animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Uploaded File List / Card Preview */}
      {files.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Selected {files.length === 1 ? 'File' : `Files (${files.length})`}
            </span>
            {multiple && files.length < maxFiles && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add more
              </button>
            )}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-1">
            {files.map((item) => (
              <div
                key={item.id}
                id={`uploaded-file-${item.id}`}
                className="flex items-center justify-between p-4 rounded-2xl glass-card border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    {getFileIcon(item.name, item.type)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate max-w-xs sm:max-w-md">
                      {item.name}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{formatBytes(item.size)}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                        <CheckCircle2 className="w-3 h-3" /> Ready
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  id={`remove-file-${item.id}`}
                  onClick={() => handleRemoveFile(item.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
                  title="Remove file"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
