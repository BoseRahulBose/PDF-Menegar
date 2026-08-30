import React from 'react';
import { ArrowLeft, ShieldCheck, Zap, Lock, Info, CheckCircle2 } from 'lucide-react';
import { ToolId, FAQItem } from '../types';
import { TOOLS_LIST } from '../utils/fileHelpers';

interface ToolLayoutProps {
  toolId: ToolId;
  onBack: () => void;
  children: React.ReactNode;
  faqs?: FAQItem[];
  tips?: string[];
}

export const ToolLayout: React.FC<ToolLayoutProps> = ({
  toolId,
  onBack,
  children,
  faqs,
  tips,
}) => {
  const tool = TOOLS_LIST.find((t) => t.id === toolId);

  return (
    <div className="min-w-0 py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Top Breadcrumb and Back Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          id="back-to-tools-btn"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Tools</span>
        </button>

        {/* Full-Stack Status Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-xs font-semibold text-blue-700 dark:text-blue-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>REST API & Client Engine</span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500 dark:text-slate-400 font-normal">Active & Synchronized</span>
        </div>
      </div>

      {/* Hero Header for Tool */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
          <span>{tool?.category?.toUpperCase()} TOOL</span>
          <span>•</span>
          <span className="text-blue-600 dark:text-blue-400">{tool?.outputFormat} Output</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {tool?.name}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {tool?.longDesc || tool?.shortDesc}
        </p>
      </div>

      {/* Main Interactive Tool Container */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200/80 dark:border-slate-800">
        {children}
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800 flex items-center justify-center gap-2.5 text-xs font-medium text-slate-600 dark:text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>Private In-Memory Pipeline</span>
        </div>
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800 flex items-center justify-center gap-2.5 text-xs font-medium text-slate-600 dark:text-slate-300">
          <Zap className="w-4 h-4 text-amber-500 shrink-0" />
          <span>High-Speed Vector Processing</span>
        </div>
        <div className="p-4 rounded-2xl bg-white/40 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800 flex items-center justify-center gap-2.5 text-xs font-medium text-slate-600 dark:text-slate-300">
          <Lock className="w-4 h-4 text-blue-500 shrink-0" />
          <span>No Account or Paywalls</span>
        </div>
      </div>

      {/* Tips & Instructions if provided */}
      {tips && tips.length > 0 && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-50/50 to-indigo-50/50 dark:from-slate-900/60 dark:to-slate-800/60 border border-blue-100 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
            <Info className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Pro Tips for Best Results</span>
          </h3>
          <ul className="grid sm:grid-cols-2 gap-2.5 text-xs text-slate-600 dark:text-slate-300">
            {tips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* FAQs Section */}
      {faqs && faqs.length > 0 && (
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white text-center">
            Frequently Asked Questions
          </h3>
          <div className="grid gap-3 max-w-3xl mx-auto">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl glass-card border border-slate-200/70 dark:border-slate-800 text-left space-y-1.5"
              >
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {faq.question}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
