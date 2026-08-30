import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { WordToPDF } from './pages/WordToPDF';
import { PDFToWord } from './pages/PDFToWord';
import { EditPDF } from './pages/EditPDF';
import { MergePDF } from './pages/MergePDF';
import { CompressPDF } from './pages/CompressPDF';
import { PDFOptimizer } from './pages/PDFOptimizer';
import { ImageToPDF } from './pages/ImageToPDF';
import { AuxiliaryPages } from './pages/AuxiliaryPages';
import { ToolId } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | ToolId | 'about' | 'contact' | 'features'>('home');
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('pdfmaster_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('pdfmaster_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('pdfmaster_theme', 'light');
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleNavigate = (view: 'home' | ToolId | 'about' | 'contact' | 'features') => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-600 selection:text-white transition-colors duration-200">
      {/* Fixed Navigation Header */}
      {currentView !== 'edit-pdf' && (
        <Navbar
          currentView={currentView}
          onNavigate={handleNavigate}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
        />
      )}

      {/* Main Content Area */}
      <main className={`flex-1 ${currentView !== 'edit-pdf' ? 'pt-24' : ''}`}>
        {currentView === 'home' && <Home onSelectTool={handleNavigate} />}
        {currentView === 'word-to-pdf' && <WordToPDF onBack={() => handleNavigate('home')} />}
        {currentView === 'pdf-to-word' && <PDFToWord onBack={() => handleNavigate('home')} />}
        {currentView === 'edit-pdf' && <EditPDF onBack={() => handleNavigate('home')} />}
        {currentView === 'merge-pdf' && <MergePDF onBack={() => handleNavigate('home')} />}
        {currentView === 'compress-pdf' && <CompressPDF onBack={() => handleNavigate('home')} />}
        {currentView === 'pdf-optimizer' && <PDFOptimizer onBack={() => handleNavigate('home')} />}
        {currentView === 'image-to-pdf' && <ImageToPDF onBack={() => handleNavigate('home')} />}
        {(currentView === 'about' || currentView === 'contact' || currentView === 'features') && (
          <AuxiliaryPages view={currentView} onNavigate={handleNavigate} />
        )}
      </main>

      {/* Footer (hidden inside full-screen editor mode to maximize canvas space) */}
      {currentView !== 'edit-pdf' && <Footer onNavigate={handleNavigate} />}
    </div>
  );
}

