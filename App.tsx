import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import RemixControls from './components/RemixControls';
import ResultViewer from './components/ResultViewer';
import { remixImageWithGemini } from './services/geminiService';
import { RemixStyle } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [remixedImage, setRemixedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<RemixStyle | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-trigger remix when style changes
  useEffect(() => {
    const performRemix = async () => {
      if (selectedStyle && originalImage && !isProcessing) {
        setIsProcessing(true);
        setError(null);
        try {
          const result = await remixImageWithGemini(originalImage, selectedStyle.prompt);
          setRemixedImage(result);
        } catch (err: any) {
          console.error(err);
          setError(err.message || 'Failed to distort reality. Try again.');
        } finally {
          setIsProcessing(false);
        }
      }
    };

    if (selectedStyle && !remixedImage) {
        performRemix();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedStyle, originalImage]);

  const handleImageSelected = (base64: string) => {
    setOriginalImage(base64);
    setRemixedImage(null);
    setSelectedStyle(null);
    setError(null);
  };

  const handleStyleSelect = (style: RemixStyle) => {
    // If we select the same style, maybe re-run? 
    // For now, let's just clear old result if distinct style, or force re-run if same.
    if (selectedStyle?.id === style.id) {
        // Force re-run by clearing result
        setRemixedImage(null);
    } else {
        setSelectedStyle(style);
        setRemixedImage(null);
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setRemixedImage(null);
    setSelectedStyle(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-void text-slate-200 selection:bg-neon-cyan selection:text-black font-sans flex flex-col">
      <Header />
      
      <main className="flex-grow px-4 relative">
        {/* Background ambient glow */}
        <div className="fixed top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-neon-purple/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

        {!originalImage && (
             <div className="flex flex-col items-center justify-center min-h-[80vh] animate-[fadeIn_1s_ease-out]">
                 <div className="text-center mb-8 space-y-4 max-w-2xl">
                     <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                         Distort <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple">Reality</span>
                     </h2>
                     <p className="text-lg text-slate-400">
                         Upload any image and let our Nano Banana AI reimagine it in impossible ways.
                     </p>
                 </div>
                 <ImageUploader onImageSelected={handleImageSelected} />
                 
                 {/* Feature list */}
                 <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-slate-500 text-sm max-w-3xl">
                     <div className="p-4 border border-slate-800 rounded-2xl bg-slate-900/30">
                         <p className="font-semibold text-slate-300 mb-1">Lightning Fast</p>
                         Powered by Gemini Flash 2.5
                     </div>
                     <div className="p-4 border border-slate-800 rounded-2xl bg-slate-900/30">
                         <p className="font-semibold text-slate-300 mb-1">Secure Processing</p>
                         Your reality is safe with us
                     </div>
                     <div className="p-4 border border-slate-800 rounded-2xl bg-slate-900/30">
                         <p className="font-semibold text-slate-300 mb-1">High Fidelity</p>
                         Crystal clear distortion
                     </div>
                 </div>
             </div>
        )}

        {originalImage && (
            <div className="py-8 animate-[slideUp_0.5s_ease-out]">
                <div className="flex justify-between items-center max-w-5xl mx-auto mb-6">
                     <button 
                        onClick={handleReset}
                        className="text-sm text-slate-500 hover:text-neon-cyan transition-colors"
                     >
                        ← Back to Upload
                     </button>
                     {selectedStyle && !isProcessing && !remixedImage && (
                         <span className="text-sm text-neon-lime animate-pulse">Initializing protocol...</span>
                     )}
                </div>

                <ResultViewer 
                    originalImage={originalImage}
                    remixedImage={remixedImage}
                    isProcessing={isProcessing}
                    selectedStyle={selectedStyle}
                    onReset={handleReset}
                />

                <RemixControls 
                    selectedStyle={selectedStyle}
                    onStyleSelect={handleStyleSelect}
                    isProcessing={isProcessing}
                />
                
                {error && (
                    <div className="max-w-lg mx-auto mt-4 p-4 bg-red-950/50 border border-red-900 text-red-200 rounded-xl text-center">
                        <p className="font-bold">System Failure</p>
                        <p className="text-sm opacity-80">{error}</p>
                        <button 
                            onClick={() => setError(null)} 
                            className="mt-2 text-xs underline hover:text-white"
                        >
                            Dismiss
                        </button>
                    </div>
                )}
            </div>
        )}
      </main>
      
      <footer className="py-6 text-center text-slate-600 text-xs border-t border-slate-900">
          <p>© {new Date().getFullYear()} NanoRemix. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
};

export default App;
