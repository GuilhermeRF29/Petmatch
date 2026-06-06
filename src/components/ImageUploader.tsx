import React, { useRef, useState } from 'react';
import { Camera, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  maxImages?: number;
  onChange: (images: string[]) => void;
  label?: string;
}

export default function ImageUploader({ images, maxImages = 1, onChange, label = 'Adicionar Foto' }: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const remainingSlots = maxImages - images.length;
      const filesToProcess = Array.from(e.target.files).slice(0, remainingSlots);
      
      const newImages: string[] = [];
      let processed = 0;
      
      filesToProcess.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            newImages.push(reader.result);
          }
          processed++;
          if (processed === filesToProcess.length) {
            onChange([...images, ...newImages]);
          }
        };
        reader.readAsDataURL(file as Blob);
      });
    }
  };

  const removeImage = (index: number) => {
    const updated = [...images];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border border-white/20 bg-slate-800/40 shadow-sm group">
              <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
              <button 
                type="button"
                onClick={() => removeImage(idx)}
                className="absolute top-2 right-2 bg-rose-500/80 hover:bg-rose-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          {images.length < maxImages && (
            <button 
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="aspect-square rounded-2xl border border-dashed border-white/40 flex flex-col items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <ImageIcon size={24} className="mb-2" />
              <span className="text-xs font-bold">Adicionar</span>
            </button>
          )}
        </div>
      )}

      {images.length === 0 && (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-8 rounded-2xl border-2 border-dashed border-white/30 hover:border-orange-500/50 hover:bg-white/5 flex flex-col items-center justify-center text-slate-400 transition-colors group cursor-pointer"
        >
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-slate-400 group-hover:text-orange-400 mb-3 transition-colors">
            <Camera size={24} />
          </div>
          <span className="font-bold text-sm text-slate-300 group-hover:text-white transition-colors">{label}</span>
          <span className="text-xs mt-1">Clique para procurar no seu dispositivo</span>
        </button>
      )}

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        multiple={maxImages > 1}
        className="hidden"
      />
    </div>
  );
}
