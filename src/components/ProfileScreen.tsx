import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { api } from '../api';
import UserProfileForm from './UserProfileForm';
import { User, LogOut, Settings, Edit3, Brain, Loader2 } from 'lucide-react';

interface ProfileScreenProps {
  userProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  onLogout: () => void;
  onSwitchRole: () => void;
}

export default function ProfileScreen({ userProfile, onSaveProfile, onLogout, onSwitchRole }: ProfileScreenProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirmSwitch, setShowConfirmSwitch] = useState(false);
  const [aiEnabled, setAiEnabled] = useState(false);
  const [aiInstructions, setAiInstructions] = useState('');
  const [welcomeMessage, setWelcomeMessage] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiFetching, setAiFetching] = useState(true);
  const [aiSaved, setAiSaved] = useState(false);

  useEffect(() => {
    if (userProfile.role === 'donor') {
      setAiFetching(true);
      api.getAiConfig().then(data => {
        setAiEnabled(data.aiEnabled);
        setAiInstructions(data.aiInstructions || '');
        setWelcomeMessage(data.welcomeMessage || '');
      }).catch(() => {}).finally(() => setAiFetching(false));
    } else {
      setAiFetching(false);
    }
  }, [userProfile.role]);

  const handleSaveAi = async () => {
    setAiLoading(true);
    try {
      await api.updateAiConfig({ aiEnabled, aiInstructions, welcomeMessage });
      setAiSaved(true);
      setTimeout(() => setAiSaved(false), 2000);
    } catch (e) {
      console.error('Failed to save AI config', e);
    } finally {
      setAiLoading(false);
    }
  };

  if (isEditing) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setIsEditing(false)}
            className="text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            ← Voltar para o perfil
          </button>
        </div>
        <UserProfileForm
          initialProfile={userProfile}
          onSave={(profile) => {
            onSaveProfile(profile);
            setIsEditing(false);
            alert('Perfil atualizado com sucesso!');
          }}
          isOnboarding={false}
        />
      </div>
    );
  }

  const roleName = userProfile.role === 'adopter' ? 'Adotante' : 'Protetor / ONG';
  const roleColor = userProfile.role === 'adopter' ? 'text-orange-400 border-orange-500/30 bg-orange-500/10' : 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10';

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Modal confirmar troca de perfil */}
      {showConfirmSwitch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="glass-panel-heavy p-8 rounded-[32px] border border-white/20 max-w-md w-full mx-4 shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-rose-500 rounded-3xl flex items-center justify-center mx-auto">
              <Settings size={32} className="text-white" />
            </div>
            <h3 className="text-xl font-display font-black text-white">Trocar Tipo de Conta?</h3>
            <p className="text-sm text-slate-300">
              Você está mudando de <b>{roleName}</b> para{' '}
              <b>{userProfile.role === 'donor' ? 'Adotante' : 'Protetor / ONG'}</b>.
              Isso pode alterar as funcionalidades disponíveis no app.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setShowConfirmSwitch(false)}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-all border border-white/10"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  setShowConfirmSwitch(false);
                  onSwitchRole();
                }}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-xl font-bold transition-all hover:scale-105"
              >
                Confirmar Troca
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="text-center space-y-1 mb-6">
        <h2 className="text-3xl font-display font-black text-white">Seu Perfil</h2>
        <p className="text-sm text-slate-400 font-medium">Gerencie suas informações e preferências.</p>
      </div>

      <div className="glass-panel-heavy p-6 md:p-8 rounded-[32px] border border-white/20 shadow-2xl flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/10 bg-slate-800/40 relative shadow-xl shrink-0 flex items-center justify-center">
          {userProfile.photoUrl ? (
            <img src={userProfile.photoUrl} alt={userProfile.name} className="w-full h-full object-cover" />
          ) : (
            <User size={48} className="text-slate-500" />
          )}
        </div>
        <div className="flex-1 text-center md:text-left space-y-3">
          <div>
            <h3 className="text-2xl font-display font-black text-white">{userProfile.name}</h3>
            <p className="text-slate-300 font-semibold">{userProfile.email}</p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${roleColor}`}>
              Conta: {roleName}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold border border-white/10 bg-white/5 text-slate-300">
              📍 {userProfile.location}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold border border-white/10 bg-white/5 text-slate-300">
              📱 {userProfile.phone}
            </span>
          </div>

          <button
            onClick={() => setIsEditing(true)}
            className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-all border border-white/10 text-sm shadow-sm"
          >
            <Edit3 size={16} />
            Editar Informações
          </button>
        </div>
      </div>

      {/* Seção de IA para protetores */}
      {userProfile.role === 'donor' && (
        <div className="glass-panel-heavy p-6 rounded-[32px] border border-white/20 shadow-2xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl">
              <Brain size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-display font-bold text-white">Assistente IA</h3>
              <p className="text-xs text-slate-400">Responda automaticamente aos adotantes com inteligência artificial</p>
            </div>
          </div>

          {aiFetching ? (
            <div className="flex items-center justify-center py-4">
              <Loader2 size={20} className="animate-spin text-slate-400" />
            </div>
          ) : (
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className={`relative w-12 h-6 rounded-full transition-colors ${aiEnabled ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow ${aiEnabled ? 'left-7' : 'left-1'}`} />
                  <input type="checkbox" className="sr-only" checked={aiEnabled} onChange={e => setAiEnabled(e.target.checked)} />
                </div>
                <span className="text-sm font-semibold text-slate-200">Ativar resposta automática com IA</span>
              </label>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400">Mensagem de boas-vindas (enviada ao adotante ao dar match):</label>
                <textarea
                  value={welcomeMessage}
                  onChange={e => setWelcomeMessage(e.target.value)}
                  placeholder="Ex: Olá! Ficamos muito felizes com seu interesse no {pet}! 🐾 Sou {protetor}, me pergunte o que quiser sobre ele."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-white/20 glass-input text-white text-sm resize-none"
                />
                <p className="text-[10px] text-slate-500">Use {'{pet}'} e {'{protetor}'} como variáveis</p>
              </div>

              {aiEnabled && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400">Instruções para a IA (como deve se comportar):</label>
                  <textarea
                    value={aiInstructions}
                    onChange={e => setAiInstructions(e.target.value)}
                    placeholder="Ex: Você é um protetor de gatos chamado João. Responda de forma acolhedora, informando sobre vacinas e castração. Seja breve e educado."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-white/20 glass-input text-white text-sm resize-none"
                  />
                </div>
              )}

              <button
                onClick={handleSaveAi}
                disabled={aiLoading}
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold rounded-xl transition-all hover:scale-[1.01] disabled:opacity-50 text-sm"
              >
                {aiLoading ? 'Salvando...' : aiSaved ? 'Salvo ✓' : 'Salvar Configuração de IA'}
              </button>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => setShowConfirmSwitch(true)}
          className="p-5 glass-panel rounded-[24px] border border-white/10 hover:border-white/30 text-left flex items-start gap-4 transition-all group"
        >
          <div className="p-3 bg-white/5 rounded-xl text-slate-300 group-hover:text-white transition-colors">
            <Settings size={24} />
          </div>
          <div>
            <h4 className="font-bold text-white mb-1">Mudar Tipo de Conta</h4>
            <p className="text-xs text-slate-400 font-medium">
              Atualmente você é {userProfile.role === 'donor' ? 'Protetor' : 'Adotante'}. Clique para trocar para {userProfile.role === 'donor' ? 'Adotante' : 'Protetor'}.
            </p>
          </div>
        </button>

        <button
          onClick={onLogout}
          className="p-5 glass-panel rounded-[24px] border border-rose-500/20 hover:border-rose-500/50 bg-rose-500/5 hover:bg-rose-500/10 text-left flex items-start gap-4 transition-all group"
        >
          <div className="p-3 rounded-xl text-rose-400 group-hover:text-rose-300 transition-colors">
            <LogOut size={24} />
          </div>
          <div>
            <h4 className="font-bold text-rose-400 mb-1">Sair da Conta</h4>
            <p className="text-xs text-rose-300/70 font-medium">
              Desconectar seu dispositivo e limpar os dados locais.
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
