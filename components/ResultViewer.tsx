import React, { useState } from 'react';
import { Download, RefreshCw, ArrowRightLeft, Loader2 } from 'lucide-react';
import { RemixStyle } from '../types';

interface ResultViewerProps {
  originalImage: string;
  remixedImage: string | null;
  isProcessing: boolean;
  selectedStyle: RemixStyle | null;
  onReset: () => void;
}

const ResultViewer: React.FC<ResultViewerProps> = ({ 
  originalImage, 
  remixedImage, 
  isProcessing,
  selectedStyle,
  onReset 
}) => {
  const [activeTab, setActiveTab] = useState<'original' | 'remixed' | 'split'>('remixed');

  const handleDownload = () => {
    if (!remixedImage) return;
    const link = document.createElement('a');
    link.href = remixedImage;
    link.download = `nanoremix-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // When processing, show a loading placeholder
  if (isProcessing) {
    return (
      <div className="w-full max-w-4xl mx-auto aspect-[16/9] sm:aspect-[2/1] bg-slate-900/50 rounded-2xl border border-slate-800 relative overflow-hidden flex flex-col items-center justify-center">
        {/* Cyberpunk grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [perspective:1000px] [transform-style:preserve-3d]"></div>
        
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="relative">
             <div className="absolute inset-0 bg-neon-cyan blur-xl opacity-20 animate-pulse"></div>
             <Loader2 className="w-12 h-12 text-neon-cyan animate-spin" />
          </div>
          <div className="text-center space-y-1">
              <h3 className="text-lg font-mono text-neon-cyan font-bold animate-pulse">PROCESSING REALITY</h3>
              <p className="text-slate-400 text-sm">Thinking Budget allocated... Distorting pixels...</p>
          </div>
        </div>
        
        {/* Scanline effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent h-4 w-full animate-[scan_2s_linear_infinite]"></div>
      </div>
    );
  }

  if (!remixedImage) {
      // Just showing original image preview before remix
      return (
        <div className="w-full max-w-lg mx-auto relative group">
             <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
                <img src={originalImage} alt="Original" className="w-full h-auto object-cover" />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-mono text-white border border-white/10">
                    ORIGINAL SOURCE
                </div>
             </div>
             
             <div className="mt-6 flex justify-center">
                 <p className="text-slate-400 text-sm animate-pulse">Select a Distortion Protocol below to begin...</p>
             </div>
        </div>
      );
  }

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-[fadeIn_0.5s_ease-out]">
      
      {/* Tab Controls */}
      <div className="flex justify-center gap-2">
        <button 
            onClick={() => setActiveTab('original')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'original' ? 'bg-slate-800 text-white ring-1 ring-slate-600' : 'text-slate-500 hover:text-slate-300'}`}
        >
            Original
        </button>
        <button 
            onClick={() => setActiveTab('remixed')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'remixed' ? 'bg-neon-cyan/20 text-neon-cyan ring-1 ring-neon-cyan/50 shadow-[0_0_10px_rgba(0,243,255,0.2)]' : 'text-slate-500 hover:text-slate-300'}`}
        >
            Remixed
        </button>
         <button 
            onClick={() => setActiveTab('split')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'split' ? 'bg-slate-800 text-white ring-1 ring-slate-600' : 'text-slate-500 hover:text-slate-300'}`}
        >
            <ArrowRightLeft className="w-3 h-3" /> Split View
        </button>
      </div>

      {/* Display Area */}
      <div className="relative w-full bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group">
        
        {activeTab === 'original' && (
             <img src={originalImage} alt="Original" className="w-full h-auto max-h-[70vh] object-contain mx-auto" />
        )}
        
        {activeTab === 'remixed' && (
            <div className="relative">
                 <img src={remixedImage} alt="Remixed" className="w-full h-auto max-h-[70vh] object-contain mx-auto" />
                 <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur px-3 py-1.5 rounded-lg border border-neon-cyan/30 flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${selectedStyle?.color.split(' ')[0].replace('text-', 'bg-')}`}></div>
                    <span className="text-xs font-mono text-white">{selectedStyle?.name.toUpperCase()}</span>
                 </div>
            </div>
        )}

        {activeTab === 'split' && (
            <div className="grid grid-cols-2 gap-1">
                <div className="relative overflow-hidden">
                     <img src={originalImage} alt="Original" className="w-full h-full object-cover" />
                     <div className="absolute top-2 left-2 bg-black/50 px-2 py-1 rounded text-[10px] text-white">BEFORE</div>
                </div>
                <div className="relative overflow-hidden">
                     <img src={remixedImage} alt="Remixed" className="w-full h-full object-cover" />
                     <div className="absolute top-2 right-2 bg-neon-cyan/20 text-neon-cyan px-2 py-1 rounded text-[10px] border border-neon-cyan/30">AFTER</div>
                </div>
            </div>
        )}

      </div>

      {/* Actions */}
      <div className="flex items-center justify-center gap-4 pt-4 pb-12">
        <button 
            onClick={onReset}
            className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-all flex items-center gap-2"
        >
            <RefreshCw className="w-4 h-4" />
            New Image
        </button>
        
        <button 
            onClick={handleDownload}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-neon-cyan to-blue-600 text-white font-bold shadow-lg shadow-neon-cyan/20 hover:shadow-neon-cyan/40 hover:scale-105 transition-all flex items-center gap-2"
        >
            <Download className="w-5 h-5" />
            Download Artifact
        </button>
      </div>

    </div>
  );
};

export default ResultViewer;
