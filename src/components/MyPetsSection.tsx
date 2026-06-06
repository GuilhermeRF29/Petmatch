import React from 'react';
import { Pet } from '../types';
import { PlusCircle, Trash, ExternalLink } from 'lucide-react';

interface MyPetsSectionProps {
  pets: Pet[];
  userEmail: string;
  onNavigateToTab: (tab: string) => void;
  onDeletePet: (petId: string) => void;
  onEditPet: (pet: Pet) => void;
}

export default function MyPetsSection({ pets, userEmail, onNavigateToTab, onDeletePet, onEditPet }: MyPetsSectionProps) {
  const myPets = pets.filter(p => p.protectorEmail === userEmail);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-800/40 p-6 rounded-[24px] border border-white/10 shadow-xl">
        <div>
          <h2 className="text-2xl font-display font-black text-white flex items-center gap-2">
            Meus Animais Anunciados 🐾
          </h2>
          <p className="text-sm text-slate-400 font-semibold mt-1">
            Gerencie os pets que você cadastrou para adoção.
          </p>
        </div>
        <button
          onClick={() => onNavigateToTab('cadastrar')}
          className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white font-bold text-sm py-2.5 px-5 rounded-xl transition-all hover:scale-[1.02] flex items-center gap-2 shadow-lg border border-white/10"
        >
          <PlusCircle size={18} />
          Anunciar Novo Pet
        </button>
      </div>

      {myPets.length === 0 ? (
        <div className="bg-slate-800/30 border border-white/5 p-12 rounded-[24px] text-center space-y-4">
          <span className="text-5xl block opacity-80">🏠</span>
          <h3 className="text-lg font-bold text-slate-200">Você ainda não anunciou nenhum pet</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Quando você cadastrar um animalzinho, ele aparecerá no Tinder de adoção de vários adotantes pela região!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-0">
          {myPets.map(pet => (
            <div key={pet.id} className="bg-slate-800/60 border border-white/10 rounded-2xl overflow-hidden shadow-lg flex flex-col group hover:border-orange-500/50 transition-all duration-300">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={pet.photoUrl} 
                  alt={pet.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1">
                  <span className="text-xs font-bold text-emerald-400">Ativo</span>
                </div>
              </div>
              
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-xl font-display font-black text-white">{pet.name}</h3>
                <p className="text-xs text-slate-400 font-bold mb-3 uppercase tracking-wider">{pet.breed} • {pet.age}</p>
                <div className="flex-1 text-sm text-slate-300 line-clamp-2">
                  {pet.description}
                </div>
                
                <div className="mt-4 pt-4 border-t border-white/10 flex gap-2">
                  <button 
                    onClick={() => {
                      if (window.confirm(`Tem certeza que deseja apagar o anúncio de ${pet.name}?`)) {
                        onDeletePet(pet.id);
                      }
                    }}
                    className="flex-1 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 rounded-xl py-2 flex items-center justify-center gap-1.5 transition-all text-xs font-bold cursor-pointer hover:border-rose-500/50"
                  >
                    <Trash size={14} /> Deletar
                  </button>
                  <button 
                    onClick={() => onEditPet(pet)}
                    className="flex-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 rounded-xl py-2 flex items-center justify-center gap-1.5 transition-all text-xs font-bold cursor-pointer hover:border-blue-500/50"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => onNavigateToTab('chats')}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 rounded-xl py-2 flex items-center justify-center gap-1.5 transition-all text-xs font-bold cursor-pointer"
                  >
                    Mensagens
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
