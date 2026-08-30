import React from 'react';
import {
  FileText,
  FileType,
  Edit3,
  Layers,
  Minimize2,
  Sliders,
  Image as ImageIcon,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { ToolId } from '../types';

interface ToolCardProps {
  id: ToolId;
  name: string;
  shortDesc: string;
  icon: string;
  badge?: string;
  popular?: boolean;
  color: string;
  lightBg: string;
  onSelect: (toolId: ToolId) => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({
  id,
  name,
  shortDesc,
  icon,
  badge,
  popular,
  color,
  lightBg,
  onSelect,
}) => {
  const renderIcon = () => {
    const iconClass = "w-6 h-6 transition-transform duration-300 group-hover:scale-110";
    switch (icon) {
      case 'FileText': return <FileText className={iconClass} />;
      case 'FileType': return <FileType className={iconClass} />;
      case 'Edit3': return <Edit3 className={iconClass} />;
      case 'Layers': return <Layers className={iconClass} />;
      case 'Minimize2': return <Minimize2 className={iconClass} />;
      case 'Sliders': return <Sliders className={iconClass} />;
      case 'Image': return <ImageIcon className={iconClass} />;
      default: return <FileText className={iconClass} />;
    }
  };

  return (
    <div
      id={`tool-card-${id}`}
      onClick={() => onSelect(id)}
      className="group relative flex flex-col justify-between p-6 rounded-2xl glass-card hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden border border-slate-200/80 dark:border-slate-800"
    >
      {/* Top ambient color glow on hover */}
      <div
        className={`absolute -top-12 -right-12 w-28 h-28 rounded-full bg-gradient-to-br ${color} opacity-0 group-hover:opacity-15 blur-xl transition-opacity duration-300`}
      />

      <div>
        {/* Header with Icon and Badge */}
        <div className="flex items-center justify-between mb-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${lightBg} shadow-xs`}
          >
            {renderIcon()}
          </div>
          {badge && (
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                popular
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {popular && <Sparkles className="w-3 h-3 inline mr-1" />}
              {badge}
            </span>
          )}
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {name}
        </h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {shortDesc}
        </p>
      </div>

      {/* Footer Action */}
      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors">
          Instant Full-Stack Processing
        </span>
        <div className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
          <span>Use Tool</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
