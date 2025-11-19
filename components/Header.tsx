import React from 'react';
import { Sparkles, Zap } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
            <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-slate-900 p-2 rounded-full ring-1 ring-slate-800">
                    <Zap className="w-6 h-6 text-neon-cyan" />
                </div>
            </div>
          <h1 className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            Nano<span className="text-neon-cyan">Remix</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-400">
                <Sparkles className="w-3 h-3 text-neon-lime" />
                <span>Powered by Gemini 2.5 Flash Image</span>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
