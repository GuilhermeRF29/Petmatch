import React from 'react';
import { Heart, UploadCloud } from 'lucide-react';

interface RoleChoiceScreenProps {
  onSelectRole: (role: 'adopter' | 'donor') => void;
}

export default function RoleChoiceScreen({ onSelectRole }: RoleChoiceScreenProps) {
  return (
    <div className="flex-1 w-full flex items-center justify-center p-4">
      <div className="glass-panel-heavy p-8 md:p-12 rounded-[32px] border border-white/45 shadow-2xl max-w-2xl w-full flex flex-col items-center animate-fadeIn text-center">

        <div className="w-20 h-20 bg-gradient-to-tr from-orange-400 to-rose-400 rounded-3xl shadow-lg flex items-center justify-center mb-6 border border-white/20">
          <Heart size={40} className="text-white fill-current animate-pulse stroke-[1.5]" />
        </div>

        <h2 className="text-2xl md:text-4xl font-display font-black text-white tracking-tight leading-tight mb-2">
          Quase lá!
        </h2>
        <p className="text-slate-300 font-semibold mb-6 max-w-sm md:text-lg">
          Para começarmos, qual é o seu objetivo principal hoje?
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
          <button
            onClick={() => onSelectRole('adopter')}
            className="flex flex-col items-center justify-center p-8 bg-slate-800/40 hover:bg-slate-700/60 border border-white/10 hover:border-orange-500/50 rounded-[24px] cursor-pointer transition-all duration-300 group hover:shadow-xl hover:scale-[1.02]"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-2xl flex items-center justify-center mb-4 text-white shadow-md group-hover:scale-110 transition-transform duration-300">
              <Heart size={32} className="stroke-[2.5]" />
            </div>
            <h3 className="font-display font-black text-white text-xl mb-2">Quero Adotar</h3>
            <p className="text-xs text-slate-300 font-bold leading-relaxed">
              Procuro um novo amigo de quatro patas para fazer parte da minha família e compartilhar minha vida.
            </p>
          </button>

          <button
            onClick={() => onSelectRole('donor')}
            className="flex flex-col items-center justify-center p-8 bg-slate-800/40 hover:bg-slate-700/60 border border-white/10 hover:border-indigo-400/50 rounded-[24px] cursor-pointer transition-all duration-300 group hover:shadow-xl hover:scale-[1.02]"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center mb-4 text-white shadow-md group-hover:scale-110 transition-transform duration-300">
              <UploadCloud size={32} className="stroke-[2.5]" />
            </div>
            <h3 className="font-display font-black text-white text-xl mb-2">Quero Doar</h3>
            <p className="text-xs text-slate-300 font-bold leading-relaxed">
              Sou um protetor independente ou ONG e tenho animaizinhos precisando de um lar amoroso e definitivo.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
