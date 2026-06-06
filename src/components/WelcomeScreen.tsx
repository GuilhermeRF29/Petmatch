import React, { useState } from 'react';
import { Heart, LogIn, UserPlus, WifiOff } from 'lucide-react';
import { UserProfile } from '../types';

interface WelcomeScreenProps {
  onRegister: (name: string, email: string, password: string, phone: string) => Promise<void>;
  onLogin: (email: string, password: string) => Promise<void>;
  savedProfile?: UserProfile | null;
  onOfflineContinue: (role: 'adopter' | 'donor') => void;
  isOnline?: boolean;
}

export default function WelcomeScreen({ onRegister, onLogin, savedProfile, onOfflineContinue, isOnline = false }: WelcomeScreenProps) {
  const [mode, setMode] = useState<'landing' | 'register' | 'login' | 'offline'>('landing');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmitRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onRegister(name, email, password, phone);
    } catch (err: any) {
      setError(err.message || 'Erro ao cadastrar.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onLogin(email, password);
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 w-full flex items-center justify-center p-4">
      <div className="glass-panel-heavy p-8 md:p-12 rounded-[32px] border border-white/45 shadow-2xl max-w-2xl w-full flex flex-col items-center animate-fadeIn text-center">

        <div className="w-20 h-20 bg-gradient-to-tr from-orange-400 to-rose-400 rounded-3xl shadow-lg flex items-center justify-center mb-6 border border-white/20">
          <Heart size={40} className="text-white fill-current animate-pulse stroke-[1.5]" />
        </div>

        <h1 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight leading-tight">
          Bem-vindo ao <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">PetMatch</span>
        </h1>

        {mode === 'landing' && (
          <div className="w-full mt-8 flex flex-col items-center gap-4">
            {savedProfile && savedProfile.name && (
              <p className="text-slate-300 font-semibold mb-2 max-w-sm md:text-lg">
                Olá novamente, <b>{savedProfile.name}</b>!
              </p>
            )}

            <button
              onClick={() => setMode('register')}
              className="flex items-center justify-center gap-2 w-full max-w-sm bg-gradient-to-r from-orange-500 via-pink-500 to-rose-500 hover:from-orange-600 hover:via-pink-600 hover:to-rose-600 border border-white/20 text-white font-display font-black text-lg py-4 px-10 rounded-[20px] shadow-xl hover:shadow-2xl transition-all cursor-pointer hover:scale-[1.03]"
            >
              <UserPlus size={20} className="stroke-[2.5]" />
              Criar Conta
            </button>

            <button
              onClick={() => setMode('login')}
              className="flex items-center justify-center gap-2 w-full max-w-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white font-display font-black text-lg py-4 px-10 rounded-[20px] shadow-xl hover:shadow-2xl transition-all cursor-pointer hover:scale-[1.03]"
            >
              <LogIn size={20} className="stroke-[2.5]" />
              Entrar
            </button>

            {!isOnline && (
              <button
                onClick={() => setMode('offline')}
                className="mt-2 flex items-center gap-2 bg-slate-700/60 hover:bg-slate-700/80 border border-white/20 text-slate-200 font-semibold text-sm py-3 px-6 rounded-[16px] transition-all cursor-pointer"
              >
                <WifiOff size={16} />
                Modo Offline (sem servidor)
              </button>
            )}
          </div>
        )}

        {mode === 'register' && (
          <form onSubmit={handleSubmitRegister} className="w-full max-w-md mt-6 space-y-4">
            <p className="text-slate-300 font-semibold text-sm">Crie sua conta</p>

            {error && <p className="text-rose-400 text-xs font-bold bg-rose-500/10 p-3 rounded-xl">{error}</p>}

            <input type="text" placeholder="Nome completo" value={name} onChange={e => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/20 glass-input text-white text-sm" required />

            <input type="email" placeholder="Seu e-mail" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/20 glass-input text-white text-sm" required />

            <input type="tel" placeholder="WhatsApp (11) 99999-9999" value={phone} onChange={e => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/20 glass-input text-white text-sm" required />

            <input type="password" placeholder="Senha (mín. 6 caracteres)" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/20 glass-input text-white text-sm" required minLength={6} />

            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-orange-500 via-pink-500 to-rose-500 text-white font-display font-black py-4 rounded-xl shadow-lg hover:scale-[1.01] transition-all cursor-pointer disabled:opacity-50 text-sm">
              {loading ? 'Criando conta...' : 'Criar Conta 🐾'}
            </button>

            <p className="text-xs text-slate-400">
              Já tem conta?{' '}
              <button type="button" onClick={() => setMode('login')}
                className="text-orange-400 font-bold hover:underline cursor-pointer">
                Fazer login
              </button>
            </p>
          </form>
        )}

        {mode === 'login' && (
          <form onSubmit={handleSubmitLogin} className="w-full max-w-md mt-6 space-y-4">
            <p className="text-slate-300 font-semibold text-sm">Faça login na sua conta</p>

            {error && <p className="text-rose-400 text-xs font-bold bg-rose-500/10 p-3 rounded-xl">{error}</p>}

            <input type="email" placeholder="Seu e-mail" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/20 glass-input text-white text-sm" required />

            <input type="password" placeholder="Sua senha" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-white/20 glass-input text-white text-sm" required />

            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-display font-black py-4 rounded-xl shadow-lg hover:scale-[1.01] transition-all cursor-pointer disabled:opacity-50 text-sm">
              {loading ? 'Entrando...' : 'Entrar 🚀'}
            </button>

            <p className="text-xs text-slate-400">
              Não tem conta?{' '}
              <button type="button" onClick={() => setMode('register')}
                className="text-orange-400 font-bold hover:underline cursor-pointer">
                Criar conta
              </button>
            </p>
          </form>
        )}

        {mode === 'offline' && (
          <div className="w-full max-w-md mt-6 space-y-4">
            <p className="text-slate-300 font-semibold text-sm">
              Sem servidor disponível. Escolha um modo para continuar offline:
            </p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => onOfflineContinue('adopter')}
                className="flex flex-col items-center p-6 bg-slate-800/40 hover:bg-slate-700/60 border border-white/10 rounded-[24px] cursor-pointer transition"
              >
                <Heart size={28} className="text-orange-400 mb-2" />
                <span className="font-bold text-white text-sm">Adotante</span>
              </button>
              <button
                onClick={() => onOfflineContinue('donor')}
                className="flex flex-col items-center p-6 bg-slate-800/40 hover:bg-slate-700/60 border border-white/10 rounded-[24px] cursor-pointer transition"
              >
                <UserPlus size={28} className="text-indigo-400 mb-2" />
                <span className="font-bold text-white text-sm">Protetor</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
