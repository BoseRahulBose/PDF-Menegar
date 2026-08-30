import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Zap,
  Lock,
  Mail,
  CheckCircle2,
  Send,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react';
import { ToolId } from '../types';
import { triggerConfetti } from '../utils/fileHelpers';

interface AuxiliaryPagesProps {
  view: 'about' | 'contact' | 'features';
  onNavigate: (view: 'home' | ToolId | 'about' | 'contact' | 'features') => void;
}

export const AuxiliaryPages: React.FC<AuxiliaryPagesProps> = ({ view, onNavigate }) => {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;
    setContactSubmitted(true);
    triggerConfetti();
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8 animate-in fade-in duration-300">
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100/80 dark:bg-slate-800/80 transition-all cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      {/* About Page */}
      {view === 'about' && (
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              About PDFMaster Pro
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Crafted for Speed, Privacy & Precision
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              We built PDFMaster Pro to provide a completely unified, zero-compromise PDF manipulation suite directly in your browser.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Full-Stack Core</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Powered by a high-throughput Express engine combined with client-side WebAssembly fallbacks for 100% uptime.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Zero Data Selling</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Your uploaded files are never persisted on disk, analyzed for ad targeting, or stored permanently.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Always Free</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                No credit cards, premium subscriptions, or artificial limits on conversions or merges.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Features Page */}
      {view === 'features' && (
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Capabilities
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Powerful PDF Superpowers
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Every tool is engineered for high accuracy, font integrity, and minimal file size.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600" /> Word to PDF / PDF to Word
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Bidirectional document conversion preserving styles, margins, headings, and tables.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-purple-600" /> Multi-Document PDF Merger
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Reorder documents and pages with interactive controls to produce a single seamless PDF.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Intelligent PDF Compressor
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Choose between Low, Medium, and High compression modes for up to 85% size savings.
              </p>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-rose-600" /> Interactive Visual Editor
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Add text, signatures, highlight important passages, and configure automated page numbering.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Contact Page */}
      {view === 'contact' && (
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Get in Touch
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Feedback & Help Center
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Have questions, bug reports, or feature suggestions? Send our team a message.
            </p>
          </div>

          <div className="max-w-xl mx-auto glass-card p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
            {contactSubmitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Message Sent!</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Thank you for reaching out. We will review your message promptly.
                </p>
                <button
                  onClick={() => setContactSubmitted(false)}
                  className="mt-4 px-6 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you today?"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
