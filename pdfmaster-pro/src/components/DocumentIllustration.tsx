import React from 'react';
import { CheckCircle2, ShieldCheck, Sparkles, Layers, Download } from 'lucide-react';

export const DocumentIllustration: React.FC = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto aspect-4/3 flex items-center justify-center p-4">
      {/* Background glowing gradients */}
      <div className="absolute w-72 h-72 rounded-full bg-blue-500/20 dark:bg-blue-600/15 blur-3xl -top-10 -left-10 animate-pulse duration-3000" />
      <div className="absolute w-72 h-72 rounded-full bg-purple-500/20 dark:bg-purple-600/15 blur-3xl -bottom-10 -right-10 animate-pulse duration-3000 delay-1000" />

      {/* Main Center Document Card */}
      <div className="relative z-20 w-72 sm:w-80 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 space-y-4 transform hover:scale-[1.02] transition-transform duration-300">
        {/* Document Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center font-bold text-xs">
              PDF
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Quarterly_Report.pdf
              </p>
              <p className="text-[10px] text-slate-400">1.8 MB • Ready</p>
            </div>
          </div>
          <span className="p-1 rounded-md bg-emerald-50 dark:bg-emerald-950 text-emerald-600 text-xs">
            <CheckCircle2 className="w-4 h-4" />
          </span>
        </div>

        {/* Skeleton content representation */}
        <div className="space-y-2.5">
          <div className="h-3.5 bg-slate-100 dark:bg-slate-800 rounded-md w-3/4" />
          <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-md w-full" />
          <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-md w-5/6" />
          <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-md w-4/6" />
        </div>

        {/* Visual Mini Chart & Signature */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Optimization</span>
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">-78% Size Reduced</p>
          </div>
          <div className="text-right">
            <div className="font-serif italic text-xs text-blue-600 dark:text-blue-400 font-bold border-b border-blue-400">
              Verified ✓
            </div>
            <span className="text-[9px] text-slate-400">Digital Seal</span>
          </div>
        </div>

        {/* Action button inside preview */}
        <div className="pt-1 flex items-center justify-between text-xs">
          <span className="text-slate-400">256-bit Encrypted</span>
          <span className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
            Download <Download className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Floating Card 1 - Top Right: Compress Badge */}
      <div className="absolute -top-4 -right-4 sm:-right-6 z-30 p-3 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 shadow-xl flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900 dark:text-white">Smart Compression</p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">Crystal Clear Quality</p>
        </div>
      </div>

      {/* Floating Card 2 - Bottom Left: Security Guarantee */}
      <div className="absolute -bottom-4 -left-4 sm:-left-6 z-30 p-3 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 shadow-xl flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900 dark:text-white">100% Client Privacy</p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">Secure In-Memory Buffer</p>
        </div>
      </div>

      {/* Floating Mini Chip - Center Left */}
      <div className="hidden sm:flex absolute top-1/2 -left-8 z-10 p-2 rounded-xl bg-purple-500/10 dark:bg-purple-950/60 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-[11px] font-bold items-center gap-1.5 shadow-sm">
        <Layers className="w-3.5 h-3.5" />
        <span>Merge & Edit</span>
      </div>
    </div>
  );
};
