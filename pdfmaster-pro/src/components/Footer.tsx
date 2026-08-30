import React from 'react';
import { FileText, Shield, Zap, Lock } from 'lucide-react';
import { ToolId } from '../types';

interface FooterProps {
  onNavigate: (view: 'home' | ToolId | 'about' | 'contact' | 'features') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="main-footer" className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-slate-800">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">256-Bit SSL Encryption</h4>
              <p className="text-xs text-slate-400 mt-0.5">Strict privacy with automatic in-memory processing buffer.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">Ultra-Fast Processing</h4>
              <p className="text-xs text-slate-400 mt-0.5">Streamlined client & server workflows with instant downloads.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm">100% Free & Unlimited</h4>
              <p className="text-xs text-slate-400 mt-0.5">No subscription traps, no hidden watermarks.</p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Col */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md">
                <FileText className="w-5 h-5" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                PDFMaster <span className="text-blue-400 text-sm font-semibold uppercase">PRO</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              All Your PDF Tools in One Place. Convert, edit, merge, compress, and optimize PDF documents with enterprise-grade quality and speed.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All backend engines operational</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Product</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  All Tools
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('word-to-pdf')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  Word to PDF
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('edit-pdf')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  PDF Editor
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('merge-pdf')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  PDF Merger
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('compress-pdf')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  PDF Compressor
                </button>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('features')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  Features
                </button>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  Feedback
                </button>
              </li>
              <li>
                <span className="text-xs px-2 py-0.5 rounded-md bg-slate-800 text-blue-400 font-mono">
                  Full-Stack Build v2.5
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 PDFMaster Pro. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Privacy Notice</span>
            <span className="hover:text-slate-300 transition-colors cursor-pointer">Security Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
