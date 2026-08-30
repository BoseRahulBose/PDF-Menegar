import React, { useState, useEffect } from 'react';
import {
  FileText,
  Moon,
  Sun,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  Layers,
  Minimize2,
  FileType,
  Edit3,
  Sliders,
  Image,
  Zap,
} from 'lucide-react';
import { ToolId } from '../types';
import { TOOLS_LIST } from '../utils/fileHelpers';

interface NavbarProps {
  currentView: 'home' | ToolId | 'about' | 'contact' | 'features';
  onNavigate: (view: 'home' | ToolId | 'about' | 'contact' | 'features') => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  isDark,
  onToggleTheme,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsDropdownOpen, setToolsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getToolIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return <FileText className="w-4 h-4" />;
      case 'FileType': return <FileType className="w-4 h-4" />;
      case 'Edit3': return <Edit3 className="w-4 h-4" />;
      case 'Layers': return <Layers className="w-4 h-4" />;
      case 'Minimize2': return <Minimize2 className="w-4 h-4" />;
      case 'Sliders': return <Sliders className="w-4 h-4" />;
      case 'Image': return <Image className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const handleToolClick = (toolId: ToolId) => {
    onNavigate(toolId);
    setToolsDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  PDFMaster
                </span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white uppercase tracking-wider">
                  PRO
                </span>
              </div>
              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400 hidden sm:block tracking-wide">
                All Your PDF Tools in One Place
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              id="nav-home-btn"
              onClick={() => onNavigate('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentView === 'home'
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/50'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
              }`}
            >
              Home
            </button>

            {/* All Tools Dropdown */}
            <div className="relative">
              <button
                id="nav-all-tools-dropdown-btn"
                onClick={() => setToolsDropdownOpen(!toolsDropdownOpen)}
                onMouseEnter={() => setToolsDropdownOpen(true)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  TOOLS_LIST.some((t) => t.id === currentView)
                    ? 'text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/50'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <span>All Tools</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    toolsDropdownOpen ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              {toolsDropdownOpen && (
                <div
                  id="nav-tools-menu"
                  onMouseLeave={() => setToolsDropdownOpen(false)}
                  className="absolute top-full left-0 w-80 mt-1.5 p-2 rounded-2xl glass-card shadow-2xl z-50 border border-slate-200/90 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-150"
                >
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      7 PDF Super Tools
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">
                      <Zap className="w-3 h-3" /> Full-Stack Powered
                    </span>
                  </div>
                  <div className="grid gap-1 mt-1">
                    {TOOLS_LIST.map((tool) => (
                      <button
                        key={tool.id}
                        id={`nav-tool-${tool.id}`}
                        onClick={() => handleToolClick(tool.id)}
                        className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition-all group cursor-pointer ${
                          currentView === tool.id
                            ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                            tool.lightBg
                          } group-hover:scale-105`}
                        >
                          {getToolIcon(tool.icon)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold truncate">
                              {tool.name}
                            </span>
                            {tool.badge && (
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                {tool.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {tool.shortDesc}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              id="nav-features-btn"
              onClick={() => onNavigate('features')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentView === 'features'
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/50'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
              }`}
            >
              Features
            </button>

            <button
              id="nav-about-btn"
              onClick={() => onNavigate('about')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentView === 'about'
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/50'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
              }`}
            >
              About
            </button>

            <button
              id="nav-contact-btn"
              onClick={() => onNavigate('contact')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                currentView === 'contact'
                  ? 'text-blue-600 dark:text-blue-400 bg-blue-50/80 dark:bg-blue-950/50'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5">
            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label="Toggle Dark Mode"
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer border border-slate-200/60 dark:border-slate-800"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400 animate-in spin-in-180 duration-300" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600 animate-in spin-in-180 duration-300" />
              )}
            </button>

            {/* Get Started CTA */}
            <button
              id="nav-get-started-btn"
              onClick={() => onNavigate('word-to-pdf')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-sm shadow-blue-500/20 active:scale-98 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get Started</span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Open Mobile Menu"
              className="md:hidden p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden mt-3 p-4 rounded-2xl glass-card border border-slate-200 dark:border-slate-800 shadow-xl space-y-3 animate-in slide-in-from-top-4 duration-200"
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                id="mobile-nav-home"
                onClick={() => {
                  onNavigate('home');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-xl text-left font-medium text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80"
              >
                Home
              </button>
              <button
                id="mobile-nav-features"
                onClick={() => {
                  onNavigate('features');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-xl text-left font-medium text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80"
              >
                Features
              </button>
              <button
                id="mobile-nav-about"
                onClick={() => {
                  onNavigate('about');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-xl text-left font-medium text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80"
              >
                About
              </button>
              <button
                id="mobile-nav-contact"
                onClick={() => {
                  onNavigate('contact');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-xl text-left font-medium text-sm text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80"
              >
                Contact
              </button>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                All Tools
              </p>
              <div className="grid gap-1.5 max-h-60 overflow-y-auto pr-1">
                {TOOLS_LIST.map((tool) => (
                  <button
                    key={tool.id}
                    id={`mobile-tool-${tool.id}`}
                    onClick={() => handleToolClick(tool.id)}
                    className="flex items-center gap-3 p-2 rounded-xl text-left text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <span className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
                      {getToolIcon(tool.icon)}
                    </span>
                    <span className="truncate">{tool.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                id="mobile-get-started-btn"
                onClick={() => {
                  onNavigate('word-to-pdf');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-xl text-center text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md"
              >
                Get Started Free
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
