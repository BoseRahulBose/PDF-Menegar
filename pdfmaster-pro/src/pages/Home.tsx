import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Search,
  CheckCircle2,
  Sliders,
  Layers,
  Minimize2,
  FileType,
  Edit3,
  Image as ImageIcon,
  Cpu,
  Globe,
} from 'lucide-react';
import { ToolId } from '../types';
import { TOOLS_LIST } from '../utils/fileHelpers';
import { ToolCard } from '../components/ToolCard';
import { DocumentIllustration } from '../components/DocumentIllustration';

interface HomeProps {
  onSelectTool: (toolId: ToolId) => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectTool }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'convert' | 'edit' | 'organize' | 'optimize'>('all');

  const filteredTools = TOOLS_LIST.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative pt-6 sm:pt-12 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/80 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Full-Stack Powered PDF Engine</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1]">
              All Your PDF Tools in <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">One Place.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Convert, edit, merge, compress, and optimize PDF documents with enterprise reliability. Free, secure, and powered by high-performance server & browser engines.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-explore-tools-btn"
                onClick={() => {
                  const el = document.getElementById('tools-grid-section');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:shadow-xl hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Explore All 7 Tools</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                id="hero-quick-edit-btn"
                onClick={() => onSelectTool('edit-pdf')}
                className="px-6 py-3.5 rounded-2xl glass-card hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all cursor-pointer border border-slate-200 dark:border-slate-800"
              >
                Open Visual PDF Editor
              </button>
            </div>

            {/* Mini Trust Stats */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 100% Free
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-500" /> 256-Bit SSL Secure
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" /> No Size Limits
              </span>
            </div>
          </div>

          {/* Right Column Graphic */}
          <div className="lg:col-span-5 flex justify-center">
            <DocumentIllustration />
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Available Modules
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
              Select a PDF Tool
            </h2>
          </div>

          {/* Search Input and Category Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools (e.g. merge, word)..."
                className="w-full pl-9 pr-4 py-2 text-sm rounded-xl glass-card border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100 placeholder-slate-400"
              />
            </div>

            <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs font-semibold">
              {(['all', 'convert', 'edit', 'organize', 'optimize'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg capitalize transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tool Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard
              key={tool.id}
              id={tool.id}
              name={tool.name}
              shortDesc={tool.shortDesc}
              icon={tool.icon}
              badge={tool.badge}
              popular={tool.popular}
              color={tool.color}
              lightBg={tool.lightBg}
              onSelect={onSelectTool}
            />
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-12 space-y-3">
            <p className="text-base text-slate-500 dark:text-slate-400">
              No tools matching &ldquo;{searchQuery}&rdquo;
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Simple 3-Step Flow
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How PDFMaster Pro Works
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Engineered for effortless document workflows in 3 easy steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl glass-card border border-slate-200/80 dark:border-slate-800 text-center space-y-4 relative">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 font-extrabold text-lg flex items-center justify-center mx-auto">
              1
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Select or Drop Files</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Drag your PDF, Word doc, or images into the secure drop zone or choose from your device.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-card border border-slate-200/80 dark:border-slate-800 text-center space-y-4 relative">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-extrabold text-lg flex items-center justify-center mx-auto">
              2
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Engine Processes</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Our high-speed Node & PDF engine transforms, merges, compresses, or edits your file in seconds.
            </p>
          </div>

          <div className="p-8 rounded-3xl glass-card border border-slate-200/80 dark:border-slate-800 text-center space-y-4 relative">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 font-extrabold text-lg flex items-center justify-center mx-auto">
              3
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Instant Download</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Your ready file is downloaded immediately with crystal-clear formatting and zero watermarks.
            </p>
          </div>
        </div>
      </section>

      {/* Security & Reliability Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" /> Enterprise Security
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Your Files Are Safe, Private, and Never Sold.
              </h2>
              <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
                All document processing takes place inside isolated, temporary in-memory sandboxes. Files are automatically deleted from server memory immediately after response delivery.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 backdrop-blur-md">
                <Lock className="w-5 h-5 text-blue-300" />
                <span className="text-xs font-semibold">End-to-End SSL Stream</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/10 backdrop-blur-md">
                <Cpu className="w-5 h-5 text-emerald-300" />
                <span className="text-xs font-semibold">Zero Disk Persistence</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
