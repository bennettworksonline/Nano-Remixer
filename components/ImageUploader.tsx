import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { MAX_IMAGE_SIZE_MB } from '../constants';

interface ImageUploaderProps {
  onImageSelected: (base64: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected }) => {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateAndProcessFile = (file: File) => {
    setError(null);
    
    if (!file.type.startsWith('image/')) {
      setError('Invalid file type. Please upload an image (JPEG, PNG, WEBP).');
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      setError(`File size too large. Max size is ${MAX_IMAGE_SIZE_MB}MB.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        onImageSelected(e.target.result as string);
      }
    };
    reader.onerror = () => {
      setError('Failed to read file.');
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="w-full max-w-xl mx-auto my-8">
      <div
        className={`relative group flex flex-col items-center justify-center w-full h-64 rounded-3xl border-2 border-dashed transition-all duration-300 ease-in-out
            ${dragActive 
                ? 'border-neon-cyan bg-neon-cyan/5 scale-[1.02]' 
                : 'border-slate-700 bg-slate-900/50 hover:border-slate-500 hover:bg-slate-900'
            }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick} // Allow clicking anywhere
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleChange}
        />

        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center p-6 space-y-4">
            <div className={`p-4 rounded-full transition-colors duration-300 ${dragActive ? 'bg-neon-cyan/20 text-neon-cyan' : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'}`}>
                {dragActive ? <ImageIcon className="w-10 h-10 animate-bounce" /> : <UploadCloud className="w-10 h-10" />}
            </div>
            <div>
                <p className="text-lg font-medium text-slate-200">
                    {dragActive ? "Drop it like it's hot!" : "Drag & drop your image here"}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                    or click to browse files (Max {MAX_IMAGE_SIZE_MB}MB)
                </p>
            </div>
        </div>
        
        {/* Decorative corner accents */}
        <div className={`absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 rounded-tl-lg transition-colors ${dragActive ? 'border-neon-cyan' : 'border-slate-600'}`}></div>
        <div className={`absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 rounded-tr-lg transition-colors ${dragActive ? 'border-neon-cyan' : 'border-slate-600'}`}></div>
        <div className={`absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 rounded-bl-lg transition-colors ${dragActive ? 'border-neon-cyan' : 'border-slate-600'}`}></div>
        <div className={`absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 rounded-br-lg transition-colors ${dragActive ? 'border-neon-cyan' : 'border-slate-600'}`}></div>

      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-900/20 border border-red-900/50 rounded-lg flex items-center gap-2 text-red-400 text-sm animate-pulse">
          <AlertCircle className="w-4 h-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
