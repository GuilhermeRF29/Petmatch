/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, Size, AgeGroup, EnergyLevel, Species } from '../types';
import { User, Home, Sparkles, Footprints, ShieldAlert, Check, Calendar, MapPin } from 'lucide-react';
import ImageUploader from './ImageUploader';
import { SPECIES_LABELS } from '../data';

interface UserProfileFormProps {
  initialProfile: UserProfile;
  onSave: (profile: UserProfile) => void;
  isOnboarding?: boolean;
}

export default function UserProfileForm({ initialProfile, onSave, isOnboarding = false }: UserProfileFormProps) {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isAdopter = profile.role === 'adopter';

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!profile.name.trim()) newErrors.name = 'Por favor, insira seu nome.';
    if (!profile.email.trim() || !profile.email.includes('@')) newErrors.email = 'E-mail inválido.';
    if (!profile.phone.trim()) newErrors.phone = 'Telefone para contato é obrigatório.';
    if (!profile.location.trim()) newErrors.location = 'Cidade e bairro são necessários.';
    
    if (isAdopter) {
      if (profile.preferredSize.length === 0) newErrors.preferredSize = 'Selecione pelo menos um porte favorito.';
      if (profile.preferredAge.length === 0) newErrors.preferredAge = 'Selecione pelo menos uma faixa etária.';
      if (!profile.staysHome) newErrors.staysHome = 'Responda com que frequência fica em casa.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     if (validate()) {
       onSave({ ...profile, signUpCompleted: true });
     }
  };

  const toggleSize = (size: Size) => {
    const list = profile.preferredSize.includes(size)
      ? profile.preferredSize.filter(s => s !== size)
      : [...profile.preferredSize, size];
    setProfile({ ...profile, preferredSize: list });
  };

  const toggleAge = (age: AgeGroup) => {
    const list = profile.preferredAge.includes(age)
      ? profile.preferredAge.filter(a => a !== age)
      : [...profile.preferredAge, age];
    setProfile({ ...profile, preferredAge: list });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl mx-auto glass-panel-heavy p-6 md:p-8 rounded-[32px] shadow-2xl border border-white/20">
      {isOnboarding && (
        <div className="text-center space-y-2">
          <div className="inline-flex p-3.5 bg-gradient-to-br from-orange-400 to-rose-400 rounded-2xl text-white mb-2 shadow-lg">
            {isAdopter ? <Footprints size={32} className="animate-bounce" /> : <User size={32} />}
          </div>
          <h2 className="text-3xl font-display font-black text-white tracking-tight">
            {isAdopter ? 'Crie seu Perfil de Adotante' : 'Crie seu Perfil de Protetor'}
          </h2>
          <p className="text-slate-300 max-w-md mx-auto text-sm font-semibold">
            {isAdopter 
              ? 'Configure suas preferências para descobrirmos os pets que se adaptam perfeitamente ao seu lar e rotina!'
              : 'Preencha suas informações para que os adotantes possam entrar em contato com você facilmente.'}
          </p>
        </div>
      )}

      {/* Seção 1: Dados Pessoais */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <User className="text-orange-400" size={20} />
          <h3 className="font-display font-black text-white text-lg">Suas Informações</h3>
        </div>

        <div className="mb-4">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Foto de Perfil ({isAdopter ? 'Opcional' : 'Recomendado'})</label>
          <ImageUploader 
            images={profile.photoUrl ? [profile.photoUrl] : []}
            maxImages={1}
            onChange={(imgs) => setProfile({ ...profile, photoUrl: imgs[0] || '' })}
            label="Anexar sua Foto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Nome Completo</label>
            <input
              type="text"
              className={`w-full px-4 py-3 rounded-xl border glass-input text-white ${errors.name ? 'border-rose-400' : 'border-white/20'}`}
              placeholder="Ex: João Silva"
              value={profile.name}
              onChange={e => setProfile({ ...profile, name: e.target.value })}
            />
            {errors.name && <p className="text-xs text-rose-500 font-semibold">{errors.name}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Seu E-mail</label>
            <input
              type="email"
              className={`w-full px-4 py-3 rounded-xl border glass-input text-white ${errors.email ? 'border-rose-400' : 'border-white/20'}`}
              placeholder="Ex: joao@email.com"
              value={profile.email}
              onChange={e => setProfile({ ...profile, email: e.target.value })}
            />
            {errors.email && <p className="text-xs text-rose-500 font-semibold">{errors.email}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Telefone (WhatsApp)</label>
            <input
              type="text"
              className={`w-full px-4 py-3 rounded-xl border glass-input text-white ${errors.phone ? 'border-rose-400' : 'border-white/20'}`}
              placeholder="Ex: (11) 99999-9999"
              value={profile.phone}
              onChange={e => setProfile({ ...profile, phone: e.target.value })}
            />
            {errors.phone && <p className="text-xs text-rose-500 font-semibold">{errors.phone}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Cidade / Bairro</label>
            <input
              type="text"
              className={`w-full px-4 py-3 rounded-xl border glass-input text-white ${errors.location ? 'border-rose-400' : 'border-white/20'}`}
              placeholder="Ex: São Paulo - Moema"
              value={profile.location}
              onChange={e => setProfile({ ...profile, location: e.target.value })}
            />
            {errors.location && <p className="text-xs text-rose-500 font-semibold">{errors.location}</p>}
          </div>
        </div>
      </div>

      {/* Somente Adotantes veem isso */}
      {isAdopter && (
        <>
          {/* Seção 2: Moradia e Ambiente */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <Home className="text-orange-400" size={20} />
              <h3 className="font-display font-black text-white text-lg">Seu Lar & Rotina</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Tipo de Residência</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, residenceType: 'house' })}
                    className={`py-3 px-4 rounded-xl font-bold border text-sm flex flex-col items-center gap-2 cursor-pointer transition-all duration-150 ${profile.residenceType === 'house' ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5 backdrop-blur-md'}`}
                  >
                    <span className="text-xl">🏡</span>
                    <span>Casa</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, residenceType: 'apartment' })}
                    className={`py-3 px-4 rounded-xl font-bold border text-sm flex flex-col items-center gap-2 cursor-pointer transition-all duration-150 ${profile.residenceType === 'apartment' ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5 backdrop-blur-md'}`}
                  >
                    <span className="text-xl">🏢</span>
                    <span>Apartamento</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Possui Quintal / Área Externa?</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, hasYard: true })}
                    className={`py-3 px-4 rounded-xl font-bold border text-sm flex flex-col items-center gap-2 cursor-pointer transition-all duration-150 ${profile.hasYard === true ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5 backdrop-blur-md'}`}
                  >
                    <span className="text-xl">🌳</span>
                    <span>Sim</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, hasYard: false })}
                    className={`py-3 px-4 rounded-xl font-bold border text-sm flex flex-col items-center gap-2 cursor-pointer transition-all duration-150 ${profile.hasYard === false ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5 backdrop-blur-md'}`}
                  >
                    <span className="text-xl">❌</span>
                    <span>Não</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Tem outras crianças em casa?</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, hasChildren: true })}
                    className={`py-3 px-4 rounded-xl font-bold border text-sm flex flex-col items-center gap-2 cursor-pointer transition-all duration-150 ${profile.hasChildren === true ? 'border-rose-500 bg-white/10 text-rose-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5 backdrop-blur-md'}`}
                  >
                    <span className="text-xl">👶</span>
                    <span>Sim</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, hasChildren: false })}
                    className={`py-3 px-4 rounded-xl font-bold border text-sm flex flex-col items-center gap-2 cursor-pointer transition-all duration-150 ${profile.hasChildren === false ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5 backdrop-blur-md'}`}
                  >
                    <span className="text-xl">👩‍💻</span>
                    <span>Não</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Tem outros Pets?</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, hasOtherPets: true })}
                    className={`py-3 px-4 rounded-xl font-bold border text-sm flex flex-col items-center gap-2 cursor-pointer transition-all duration-150 ${profile.hasOtherPets === true ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5 backdrop-blur-md'}`}
                  >
                    <span className="text-xl">🐈🐕</span>
                    <span>Sim</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, hasOtherPets: false })}
                    className={`py-3 px-4 rounded-xl font-bold border text-sm flex flex-col items-center gap-2 cursor-pointer transition-all duration-150 ${profile.hasOtherPets === false ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5 backdrop-blur-md'}`}
                  >
                    <span className="text-xl">✨</span>
                    <span>Não</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Você fica em casa?</label>
                  {errors.staysHome && <span className="text-[10px] text-rose-500 font-bold">{errors.staysHome}</span>}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, staysHome: 'always' })}
                    className={`py-2 px-1 rounded-xl border text-xs font-bold cursor-pointer flex flex-col items-center gap-1.5 transition-all duration-150 ${profile.staysHome === 'always' ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5'}`}
                  >
                    <span className="text-lg">🏡</span>
                    <span>Maior parte</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, staysHome: 'sometimes' })}
                    className={`py-2 px-1 rounded-xl border text-xs font-bold cursor-pointer flex flex-col items-center gap-1.5 transition-all duration-150 ${profile.staysHome === 'sometimes' ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5'}`}
                  >
                    <span className="text-lg">🏢</span>
                    <span>Trabalho fora</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, staysHome: 'rarely' })}
                    className={`py-2 px-1 rounded-xl border text-xs font-bold cursor-pointer flex flex-col items-center gap-1.5 transition-all duration-150 ${profile.staysHome === 'rarely' ? 'border-rose-500 bg-white/10 text-rose-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5'}`}
                  >
                    <span className="text-lg">✈️</span>
                    <span>Raramente</span>
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Disponibilidade para Viagens (Leva o pet?)</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, travelAvailability: true })}
                    className={`py-2 px-4 rounded-xl border text-sm font-bold cursor-pointer flex flex-col items-center gap-1.5 transition-all duration-150 ${profile.travelAvailability === true ? 'border-emerald-500 bg-white/10 text-emerald-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5'}`}
                  >
                    <span className="text-xl">🧳</span>
                    <span>Leva junto</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfile({ ...profile, travelAvailability: false })}
                    className={`py-2 px-4 rounded-xl border text-sm font-bold cursor-pointer flex flex-col items-center gap-1.5 transition-all duration-150 ${profile.travelAvailability === false ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5'}`}
                  >
                    <span className="text-xl">🚫</span>
                    <span>Deixa c/ alguém</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Seu Nível de Atividade Física</label>
              <div className="grid grid-cols-3 gap-3">
                {(['low', 'medium', 'high'] as EnergyLevel[]).map(lvl => {
                  const label = lvl === 'low' ? 'Calmo' : lvl === 'medium' ? 'Moderado' : 'Super Ativo';
                  const icon = lvl === 'low' ? '🛋️' : lvl === 'medium' ? '🚶' : '🏃‍♂️';
                  const textHelp = lvl === 'low' ? 'Sonecas' : lvl === 'medium' ? 'Caminhadas' : 'Trilhas';
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setProfile({ ...profile, activeLevel: lvl })}
                      className={`py-3 px-2 rounded-xl border cursor-pointer text-center flex flex-col items-center justify-between transition-all duration-150 ${profile.activeLevel === lvl ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md font-bold' : 'border-white/10 bg-slate-800/40 text-slate-400 hover:bg-white/5'}`}
                    >
                      <span className="text-xl mb-1">{icon}</span>
                      <span className="text-xs font-bold">{label}</span>
                      <span className="text-[9px] text-slate-500 mt-1 line-clamp-1">{textHelp}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Seção 3: Preferência de Animais */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <Sparkles className="text-orange-400" size={20} />
              <h3 className="font-display font-black text-white text-lg">Seus Companheiros Ideais</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Animal Desejado</label>
                <select
                  value={profile.preferredSpecies}
                  onChange={e => setProfile({ ...profile, preferredSpecies: e.target.value as Species | 'all' })}
                  className="w-full px-3 py-3 border border-white/20 rounded-xl glass-input text-white outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 bg-slate-800"
                >
                  <option value="all" className="bg-slate-800">🐾 Todos / Qualquer um</option>
                  {Object.entries(SPECIES_LABELS).map(([key, label]) => (
                    <option key={key} value={key} className="bg-slate-800">{label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Porte Favotiro</label>
                  {errors.preferredSize && <span className="text-[10px] text-rose-500 font-bold">{errors.preferredSize}</span>}
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {(['small', 'medium', 'large'] as Size[]).map(sz => {
                    const title = sz === 'small' ? 'Pequeno' : sz === 'medium' ? 'Médio' : 'Grande';
                    const isSelected = profile.preferredSize.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => toggleSize(sz)}
                        className={`py-3 px-2 rounded-xl border text-sm font-bold cursor-pointer flex flex-col items-center justify-between transition-all duration-150 ${isSelected ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5'}`}
                      >
                        <div className="flex justify-between w-full items-center px-1 mb-1">
                          <span className="opacity-0">✓</span>
                          {isSelected ? <span className="text-xs text-orange-400 font-extrabold bg-white/20 rounded-full w-4 h-4 flex items-center justify-center">✓</span> : <span className="w-4 h-4 rounded-full border border-white/25"></span>}
                        </div>
                        <span>{title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Idade de Preferência</label>
                  {errors.preferredAge && <span className="text-[10px] text-rose-500 font-bold">{errors.preferredAge}</span>}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {(['cub', 'young', 'adult', 'senior'] as AgeGroup[]).map(ag => {
                    const title = ag === 'cub' ? 'Filhote' : ag === 'young' ? 'Jovem' : ag === 'adult' ? 'Adulto' : 'Idoso';
                    const help = ag === 'cub' ? '0 a 6m' : ag === 'young' ? '6m a 2a' : ag === 'adult' ? '2a a 7a' : '7a+';
                    const isSelected = profile.preferredAge.includes(ag);
                    return (
                      <button
                        key={ag}
                        type="button"
                        onClick={() => toggleAge(ag)}
                        className={`py-2 rounded-xl border text-[11px] font-bold cursor-pointer flex flex-col items-center justify-between transition-all duration-150 ${isSelected ? 'border-orange-500 bg-white/10 text-orange-400 shadow-md' : 'border-white/10 bg-slate-800/40 text-slate-300 hover:bg-white/5'}`}
                      >
                        <div className="flex justify-between w-full items-center px-1 mb-1">
                          <span className="opacity-0">✓</span>
                          {isSelected ? <span className="text-[9px] text-orange-400 font-extrabold bg-white/20 rounded-full w-3.5 h-3.5 flex items-center justify-center">✓</span> : <span className="w-3.5 h-3.5 rounded-full border border-white/25"></span>}
                        </div>
                        <span className="text-center">{title}</span>
                        <span className="text-[9px] text-slate-500 mt-1">{help}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          
          {hasCriticalMismatches(profile) && (
            <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-amber-500 text-xs flex gap-3 shadow-sm">
              <ShieldAlert size={20} className="shrink-0" />
              <div className="space-y-1">
                <span className="font-bold block text-amber-400">Aviso: Crianças em Casa</span>
                <p className="font-medium text-amber-200/80">
                  Nosso algoritmo filtrará animais que exigem cuidados extras para reforçar a segurança física da família.
                </p>
              </div>
            </div>
          )}
        </>
      )}

      {/* Somente Doadores/Protetores veem isso */}
      {!isAdopter && (
        <div className="space-y-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 border-b border-white/10 pb-2">
            <Footprints className="text-orange-400" size={20} />
            <h3 className="font-display font-black text-white text-lg">Logística de Adoção</h3>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Endereço de Coleta (Sede / ONG)</label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-white/20 glass-input text-white"
              placeholder="Ex: Rua das Rosas, 123"
              value={profile.collectionAddress || ''}
              onChange={e => setProfile({ ...profile, collectionAddress: e.target.value })}
            />
          </div>

          <label className="flex items-start gap-2 cursor-pointer mt-4 bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition">
            <input
              type="checkbox"
              checked={profile.canDeliverPet || false}
              onChange={e => setProfile({ ...profile, canDeliverPet: e.target.checked })}
              className="mt-1 flex-shrink-0 w-4 h-4 rounded text-orange-500 focus:ring-orange-500 bg-slate-800 border-white/20"
            />
            <div>
              <span className="font-bold text-slate-200 block">Posso levar o pet ao adotante</span>
              <p className="text-slate-400 text-xs">Marcando esta opção, você se disponibiliza para realizar a entrega na casa do adotante caso fechado o acordo.</p>
            </div>
          </label>
        </div>
      )}

      {/* Botão de Envio */}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-orange-500 via-pink-500 to-rose-500 text-white font-display font-black py-4 rounded-xl shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_25px_rgba(249,115,22,0.5)] hover:scale-[1.01] transition-all cursor-pointer text-center text-base flex justify-center items-center gap-2 border border-white/10"
      >
        <Check size={20} className="stroke-[3]" />
        <span>{isOnboarding ? (isAdopter ? 'Ver Animais Disponíveis 🐾' : 'Começar a Anunciar ✨') : 'Salvar Perfil'}</span>
      </button>
    </form>
  );
}

function hasCriticalMismatches(profile: UserProfile): boolean {
  return profile.hasChildren;
}
