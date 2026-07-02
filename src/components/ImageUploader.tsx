import React, { useState, useRef } from 'react';
import { Upload, X, Camera, Image, FileImage, RefreshCw, Eye } from 'lucide-react';

interface ImageUploaderProps {
  id: string;
  label: string;
  value: string;
  onChange: (base64: string) => void;
  onClear: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  id,
  label,
  value,
  onChange,
  onClear,
}) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const [isCompressing, setIsCompressing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Compress image on client side using canvas
  const processAndCompressFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Xahiş olunur yalnız şəkil faylı seçin.');
      return;
    }

    setIsCompressing(true);
    setErrorMsg(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new window.Image();
      img.onload = () => {
        // Target dimensions (e.g., max 1000px for crisp but compact storage)
        const MAX_WIDTH = 1000;
        const MAX_HEIGHT = 1000;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          // Draw image on canvas
          ctx.drawImage(img, 0, 0, width, height);
          
          // Compress as JPEG with 0.75 quality for the perfect balance of quality vs data size
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
          onChange(compressedBase64);
        } else {
          setErrorMsg('Şəkil emal edilərkən xəta baş verdi.');
        }
        setIsCompressing(false);
      };

      img.onerror = () => {
        setErrorMsg('Şəkil faylı oxunarkən xəta baş verdi.');
        setIsCompressing(false);
      };

      if (event.target?.result) {
        img.src = event.target.result as string;
      }
    };

    reader.onerror = () => {
      setErrorMsg('Fayl oxunarkən xəta baş verdi.');
      setIsCompressing(false);
    };

    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processAndCompressFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processAndCompressFile(e.dataTransfer.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <label className="text-gray-400 text-[10px] uppercase font-mono font-bold block">
        {label}
      </label>

      {value ? (
        // Preview State
        <div className="relative group border border-gray-800 rounded-2xl overflow-hidden bg-black/60 aspect-[4/3] max-h-[220px] flex items-center justify-center">
          <img
            src={value}
            alt={label}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
          
          {/* Overlay controls */}
          <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center gap-3">
            <span className="text-gray-300 text-xs font-sans">Yüklənib (Yüksək keyfiyyət)</span>
            
            <div className="flex gap-2">
              <button
                type="button"
                onClick={triggerFileInput}
                className="p-2 bg-amber-500 hover:bg-amber-400 text-black rounded-xl transition-all flex items-center gap-1 text-xs font-bold font-sans cursor-pointer"
                title="Şəkli dəyiş"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Yenilə</span>
              </button>
              
              <button
                type="button"
                onClick={onClear}
                className="p-2 bg-red-500/25 hover:bg-red-500/40 border border-red-500/40 text-red-300 hover:text-white rounded-xl transition-all flex items-center gap-1 text-xs font-bold font-sans cursor-pointer"
                title="Şəkli sil"
              >
                <X className="w-4 h-4" />
                <span>Sil</span>
              </button>
            </div>
          </div>

          {/* Delete quick button on top right */}
          <button
            type="button"
            onClick={onClear}
            className="absolute top-2.5 right-2.5 p-1.5 bg-black/80 hover:bg-red-500/85 text-gray-400 hover:text-white rounded-full transition-all border border-gray-900"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        // Upload State Drag & Drop Area
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={triggerFileInput}
          className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${
            isDragActive
              ? 'border-amber-500 bg-amber-500/10'
              : 'border-gray-800 bg-black/40 hover:border-gray-700 hover:bg-black/60'
          }`}
        >
          {isCompressing ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-amber-400 text-xs font-mono">ŞƏKİL OPTİMALLAŞDIRILIR...</span>
            </div>
          ) : (
            <>
              <div className="p-3 bg-gray-950 border border-gray-850 text-gray-400 rounded-xl group-hover:text-amber-400 transition-colors">
                <Upload className="w-6 h-6 text-zinc-400" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-gray-200 text-xs font-sans font-bold">
                  Sürükləyin və ya klikləyərək fayl seçin
                </p>
                <p className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">
                  Kompüter / Mobil Kamera dəstəklənir
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {errorMsg && (
        <p className="text-red-400 text-[10px] font-mono uppercase tracking-wide">
          ⚠️ {errorMsg}
        </p>
      )}

      {/* Hidden native input */}
      <input
        id={id}
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};
