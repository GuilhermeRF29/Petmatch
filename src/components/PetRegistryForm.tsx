import React, { useState } from 'react';
import { Pet, Species, Size, AgeGroup, EnergyLevel } from '../types';
import { Plus, Check, ShieldAlert, Image, Save } from 'lucide-react';
import { SUGGESTED_TEMPERAMENTS, SPECIES_LABELS } from '../data';
import ImageUploader from './ImageUploader';

interface PetRegistryFormProps {
  onRegister: (pet: Omit<Pet, 'id'>) => void;
  initialData?: Pet;
}

export default function PetRegistryForm({ onRegister, initialData }: PetRegistryFormProps) {
  const [name, setName] = useState(initialData?.name || '');
  const [species, setSpecies] = useState<Species>(initialData?.species || 'dog');
  const [breed, setBreed] = useState(initialData?.breed || 'SRD (Vira-lata)');
  const [color, setColor] = useState(initialData?.color || '');
  const [ageValue, setAgeValue] = useState(initialData?.age || '');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(initialData?.ageGroup || 'young');
  const [size, setSize] = useState<Size>(initialData?.size || 'medium');
  const [energy, setEnergy] = useState<EnergyLevel>(initialData?.energy || 'medium');
  const [selectedTemperaments, setSelectedTemperaments] = useState<string[]>(initialData?.temperament || []);
  const [selectedSocial, setSelectedSocial] = useState<string[]>(initialData?.socializedWith || ['Crianças']);
  const [photoUrls, setPhotoUrls] = useState<string[]>(initialData?.photoUrls || (initialData?.photoUrl ? [initialData.photoUrl] : []));
  const [description, setDescription] = useState(initialData?.description || '');
  const [location, setLocation] = useState(initialData?.location || 'São Paulo - Pinheiros');
  const [protectorName, setProtectorName] = useState(initialData?.protectorName || '');
  const [protectorPhone, setProtectorPhone] = useState(initialData?.protectorPhone || '');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const toggleTemperament = (temp: string) => {
    setSelectedTemperaments(prev =>
      prev.includes(temp) ? prev.filter(t => t !== temp) : [...prev, temp]
    );
  };

  const toggleSocial = (socialItem: string) => {
    setSelectedSocial(prev =>
      prev.includes(socialItem) ? prev.filter(s => s !== socialItem) : [...prev, socialItem]
    );
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Insira o nome do animal.';
    if (!ageValue.trim()) errs.age = 'Informe a idade aproximada do pet.';
    if (!location.trim()) errs.location = 'Informe o local ou bairro onde o pet se encontra.';
    if (!protectorName.trim()) errs.protectorName = 'Seu nome ou nome da ONG é obrigatório.';
    if (!protectorPhone.trim()) errs.protectorPhone = 'O telefone / Whatsapp para contato é obrigatório.';
    if (photoUrls.length === 0) errs.photoUrl = 'Forneça no mínimo 1 foto do pet para os adotantes!';
    if (selectedTemperaments.length === 0) errs.temperaments = 'Escolha pelo menos 1 traço de temperamento.';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onRegister({
      name,
      species,
      breed,
      color,
      age: ageValue,
      ageGroup,
      size,
      energy,
      temperament: selectedTemperaments,
      photoUrl: photoUrls[0] || '',
      photoUrls: photoUrls,
      description: description.trim() || `Um pet extremamente dócil de raça ${breed}, pronto para alegrar o seu lar.`,
      location,
      protectorName,
      protectorPhone,
      socializedWith: selectedSocial
    });

    // Notify success
    setSuccess(true);
    
    // Clear inputs with delay
    setTimeout(() => {
      setName('');
      setBreed('SRD (Vira-lata)');
      setColor('');
      setAgeValue('');
      setPhotoUrls([]);
      setDescription('');
      setSelectedTemperaments([]);
      setSuccess(false);
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto glass-panel-heavy p-6 md:p-8 rounded-[32px] shadow-2xl border border-white/20">
      
      <div className="text-center space-y-1">
        <div className="inline-flex p-3 bg-gradient-to-br from-orange-400 to-rose-400 rounded-2xl text-white mb-2 shadow-lg">
          <Plus size={28} className="stroke-[2.5]" />
        </div>
        <h3 className="text-2xl font-display font-black text-white tracking-tight">{initialData ? 'Editar Pet' : 'Anunciar Pet para Adoção'}</h3>
        <p className="text-slate-300 text-xs max-w-sm mx-auto leading-normal font-semibold">
          Cadastre as características de humor, porte e idade para que os adotantes ideais recebam o pet em seu feed!
        </p>
      </div>

      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center gap-2 font-bold shadow-sm">
          <Check size={18} className="text-emerald-400 animate-bounce" />
          <span>Sucesso! O pet foi {initialData ? 'atualizado' : 'adicionado ao catálogo'} com sucesso.🐾</span>
        </div>
      )}

      {/* Seção 1: Características Principais */}
      <div className="space-y-4 pt-1">
        <div className="border-b border-white/10 pb-1">
          <h4 className="font-display font-black text-white text-sm">1. Características Gerais</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Nome do Bichinho</label>
            <input
              type="text"
              placeholder="Ex: Toddy, Pipoca, Amora"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            />
            {errors.name && <span className="text-rose-500 text-[10px] font-bold">{errors.name}</span>}
          </div>

          <div className="space-y-2">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Espécie</label>
            <select
              value={species}
              onChange={e => setSpecies(e.target.value as Species)}
              className="w-full px-3 py-2.5 border border-white/20 rounded-xl glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 bg-slate-800"
            >
              {Object.entries(SPECIES_LABELS).map(([key, label]) => (
                <option key={key} value={key} className="bg-slate-800">{label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Raça / Tipo</label>
            <input
              type="text"
              value={breed}
              onChange={e => setBreed(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Cor Predominante</label>
            <input
              type="text"
              placeholder="Ex: Preto, Branco, Caramelo"
              value={color}
              onChange={e => setColor(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Idade (Texto para exibição)</label>
            <input
              type="text"
              placeholder="Ex: 5 meses, 1 ano e 3 meses"
              value={ageValue}
              onChange={e => setAgeValue(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            />
            {errors.age && <span className="text-rose-500 text-[10px] font-bold">{errors.age}</span>}
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Faixa etária do Algoritmo</label>
            <select
              value={ageGroup}
              onChange={e => setAgeGroup(e.target.value as AgeGroup)}
              className="w-full px-3 py-2.5 border border-white/20 rounded-xl glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            >
              <option value="cub" className="bg-slate-800">👶 Filhote (Até 6 meses)</option>
              <option value="young" className="bg-slate-800">👦 Jovem (6 meses a 2 anos)</option>
              <option value="adult" className="bg-slate-800">👨 Adulto (2 anos a 7 anos)</option>
              <option value="senior" className="bg-slate-800">👴 Idoso (Acima de 7 anos)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Porte do Pet</label>
            <select
              value={size}
              onChange={e => setSize(e.target.value as Size)}
              className="w-full px-3 py-2.5 border border-white/20 rounded-xl glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            >
              <option value="small" className="bg-slate-800">Porte Pequeno (Até 10kg)</option>
              <option value="medium" className="bg-slate-800">Porte Médio (10kg a 25kg)</option>
              <option value="large" className="bg-slate-800">Porte Grande (Acima de 25kg)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Nível de Energia</label>
            <select
              value={energy}
              onChange={e => setEnergy(e.target.value as EnergyLevel)}
              className="w-full px-3 py-2.5 border border-white/20 rounded-xl glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            >
              <option value="low" className="bg-slate-800">Baixo (Sonecas, calmo)</option>
              <option value="medium" className="bg-slate-800">Médio (Brinca moderado)</option>
              <option value="high" className="bg-slate-800">Alto (Quer correr bastante)</option>
            </select>
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Cidade / Localidade de Adoção</label>
            <input
              type="text"
              placeholder="Ex: São Paulo - Pinheiros"
              value={location}
              onChange={e => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            />
            {errors.location && <span className="text-rose-500 text-[10px] font-bold">{errors.location}</span>}
          </div>
        </div>
      </div>

      {/* Seção 2: Temperamentos */}
      <div className="space-y-3 pt-2">
        <div className="flex justify-between items-center border-b border-white/10 pb-1">
          <h4 className="font-display font-black text-white text-sm">2. Temperamento e Convivência</h4>
          {errors.temperaments && <span className="text-rose-500 text-[10px] font-bold">{errors.temperaments}</span>}
        </div>

        <div className="space-y-2 text-xs font-semibold">
          <p className="text-slate-400 mb-1">Selecione as qualidades principais de humor do pet (máx. 3):</p>
          <div className="flex flex-wrap gap-2 font-bold">
            {SUGGESTED_TEMPERAMENTS.map(t => {
              const isSelected = selectedTemperaments.includes(t);
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTemperament(t)}
                  className={`px-3 py-1.5 rounded-full border text-[11px] font-bold cursor-pointer transition-all duration-150 ${
                    isSelected ? 'bg-orange-500 text-white border-orange-500 font-extrabold shadow-sm' : 'bg-slate-800/40 border-white/10 text-slate-300 hover:bg-white/5 backdrop-blur-sm'
                  }`}
                >
                  {isSelected ? '✓ ' : ''}{t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Socializing traits */}
        <div className="space-y-2 text-xs pt-2 font-semibold">
          <p className="text-slate-400 mb-1">Ele convive bem ou socializa com:</p>
          <div className="grid grid-cols-3 gap-2">
            {['Crianças', 'Outros Cães', 'Gatos'].map(soc => {
              const isSelected = selectedSocial.includes(soc);
              return (
                <button
                  key={soc}
                  type="button"
                  onClick={() => toggleSocial(soc)}
                  className={`py-2 px-3 rounded-xl border font-bold cursor-pointer transition-all duration-150 ${
                    isSelected ? 'border-orange-500 bg-white/10 text-orange-400 shadow-sm font-extrabold' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5 backdrop-blur-sm'
                  }`}
                >
                  {isSelected ? '✓ ' : ''}{soc}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Seção 3: Imagem e Descrição */}
      <div className="space-y-4 pt-2">
        <div className="border-b border-white/10 pb-1">
          <h4 className="font-display font-black text-white text-sm">3. Fotos & Biografia</h4>
        </div>

        <div className="space-y-3 font-semibold">
          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase text-xs tracking-wider block">Fotos do Pet ({photoUrls.length}/4)</label>
            <ImageUploader 
              images={photoUrls}
              maxImages={4}
              onChange={setPhotoUrls}
              label="Adicionar Fotos do Pet"
            />
            {errors.photoUrl && <span className="text-rose-500 text-[10px] font-bold block mt-1">{errors.photoUrl}</span>}
          </div>

          <div className="space-y-1 pt-2">
            <label className="text-slate-400 font-bold text-xs uppercase tracking-wider block">Biografia / História</label>
            <textarea
              placeholder="Conte fatos graciosos sobre como foi seu resgate, se possui alguma deficiência, as vacinas aplicadas ou o humor geral dele..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={3}
              style={{ resize: 'none' }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 text-sm font-medium"
            />
          </div>
        </div>
      </div>

      {/* Seção 4: Dados do Protetor */}
      <div className="space-y-4 pt-2">
        <div className="border-b border-white/10 pb-1">
          <h4 className="font-display font-black text-white text-sm">4. Seus Dados de Contato</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Seu Nome ou ONG</label>
            <input
              type="text"
              placeholder="Ex: Mariana, Lar de Anjos"
              value={protectorName}
              onChange={e => setProtectorName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            />
            {errors.protectorName && <span className="text-rose-500 text-[10px] font-bold">{errors.protectorName}</span>}
          </div>

          <div className="space-y-1">
            <label className="text-slate-400 font-bold uppercase tracking-wider block">Celular / Whatsapp</label>
            <input
              type="text"
              placeholder="Ex: (11) 98765-4321"
              value={protectorPhone}
              onChange={e => setProtectorPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-white/20 glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500"
            />
            {errors.protectorPhone && <span className="text-rose-500 text-[10px] font-bold">{errors.protectorPhone}</span>}
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-rose-500 text-white font-display font-black text-center shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.5)] hover:scale-[1.01] transition-all cursor-pointer border border-white/10 flex items-center justify-center gap-1.5 mt-4"
      >
        <Save size={20} className="stroke-[3]" />
        <span>{initialData ? 'Salvar Alterações' : 'Salvar e Anunciar Pet'} 🐾</span>
      </button>

    </form>
  );
}
