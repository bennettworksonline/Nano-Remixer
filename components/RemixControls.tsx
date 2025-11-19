import React from 'react';
import { REMIX_STYLES } from '../constants';
import { RemixStyle } from '../types';
import { Zap, Sunset, FileText, Droplet, Grid, PenTool } from 'lucide-react';

interface RemixControlsProps {
  selectedStyle: RemixStyle | null;
  onStyleSelect: (style: RemixStyle) => void;
  isProcessing: boolean;
}

const iconMap: Record<string, React.ReactNode> = {
  'zap': <Zap className="w-5 h-5" />,
  'sunset': <Sunset className="w-5 h-5" />,
  'file': <FileText className="w-5 h-5" />,
  'droplet': <Droplet className="w-5 h-5" />,
  'grid': <Grid className="w-5 h-5" />,
  'pen-tool': <PenTool className="w-5 h-5" />,
};

const RemixControls: React.FC<RemixControlsProps> = ({ selectedStyle, onStyleSelect, isProcessing }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-8 mb-12">
        <h2 className="text-xl font-semibold text-slate-200 mb-6 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-neon-cyan rounded-full"></span>
            Select Distortion Protocol
        </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {REMIX_STYLES.map((style) => {
          const isSelected = selectedStyle?.id === style.id;
          // Dynamic class logic for selection
          const containerClasses = isSelected
            ? `bg-slate-900 border-2 ${style.color} shadow-[0_0_15px_rgba(0,0,0,0.3)]`
            : 'bg-slate-900/50 border border-slate-800 hover:border-slate-600 hover:bg-slate-800/80 text-slate-400';

          const iconColor = isSelected ? '' : 'text-slate-500'; // Inherit color if selected, else gray

          return (
            <button
              key={style.id}
              onClick={() => !isProcessing && onStyleSelect(style)}
              disabled={isProcessing}
              className={`
                relative overflow-hidden rounded-xl p-4 text-left transition-all duration-200
                flex items-start gap-4 group
                ${containerClasses}
                ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
                {/* Glow Effect on Hover */}
                {!isSelected && !isProcessing && (
                    <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                )}

              <div className={`p-2 rounded-lg bg-slate-950 ${iconColor}`}>
                {iconMap[style.icon]}
              </div>
              <div>
                <h3 className={`font-bold text-sm ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                    {style.name}
                </h3>
                <p className="text-xs mt-1 opacity-80 leading-relaxed">
                    {style.description}
                </p>
              </div>
              
              {isSelected && (
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-white animate-pulse shadow-[0_0_8px_white]"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default RemixControls;
