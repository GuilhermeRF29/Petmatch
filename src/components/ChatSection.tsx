/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Chat, ChatMessage, Pet } from '../types';
import { api } from '../api';
import { Send, FileClock, Phone, MessageSquare, AlertCircle, Loader2 } from 'lucide-react';

interface ChatSectionProps {
  chats: Chat[];
  activeChatId: string | null;
  onSelectChat: (chatId: string) => void;
  onSendMessage: (chatId: string, text: string) => void;
  onScheduleForPet: (petId: string) => void;
  pets: Pet[];
}

export default function ChatSection({
  chats,
  activeChatId,
  onSelectChat,
  onSendMessage,
  onScheduleForPet,
  pets
}: ChatSectionProps) {
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [initialLoading, setInitialLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<ChatMessage[]>([]);
  const prevLenRef = useRef(0);

  const activeChat = chats.find(c => c.id === activeChatId);
  const correspondingPet = activeChat ? pets.find(p => p.id === activeChat.petId) : null;

  // Fetch messages from API when chat is selected, and poll for new ones
  useEffect(() => {
    if (!activeChatId) {
      setMessages([]);
      return;
    }

    let cancelled = false;
    let pollTimer: ReturnType<typeof setTimeout>;

    async function fetchMessages() {
      try {
        const data = await api.getMessages(activeChatId);
        if (!cancelled) {
          setMessages(data);
          messagesRef.current = data;
        }
      } catch {}
    }

    setInitialLoading(true);
    fetchMessages().finally(() => { if (!cancelled) setInitialLoading(false); });

    // Poll silently every 3s — no loading state, no flicker
    pollTimer = setInterval(fetchMessages, 3000);

    return () => {
      cancelled = true;
      clearInterval(pollTimer);
    };
  }, [activeChatId]);

  // Auto scroll to bottom only when a new message from the other person arrives
  useEffect(() => {
    const curLen = messages.length;
    if (curLen > prevLenRef.current) {
      const last = messages[curLen - 1];
      if (last && last.sender !== 'user') {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
      prevLenRef.current = curLen;
    }
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeChatId) return;

    onSendMessage(activeChatId, inputText.trim());
    setInputText('');

    // Optimistic: add user message locally immediately
    const timeNow = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `msg_opt_${Date.now()}`,
      sender: activeChat?.isDonor ? 'protector' : 'user',
      text: inputText.trim(),
      timestamp: timeNow
    };
    setMessages(prev => [...prev, userMsg]);
    // Scroll to bottom after sending
    requestAnimationFrame(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }));
  };

  return (
    <div className="w-full flex glass-panel rounded-[28px] overflow-hidden border border-white/40 shadow-2xl h-[75vh] min-h-[500px] relative">
      
      {/* Sidebar List of Chats */}
      <div className={`w-full md:w-80 shrink-0 border-r border-white/20 flex flex-col ${activeChatId ? 'hidden md:flex' : 'flex'} bg-white/10 backdrop-blur-lg`}>
        <div className="p-4 border-b border-white/20 shrink-0 bg-white/25 backdrop-blur-sm">
          <h3 className="font-display font-black text-white text-lg flex items-center gap-2">
            <MessageSquare className="text-orange-600 stroke-[2.5]" size={18} />
            <span>Suas Conversas</span>
          </h3>
          <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-bold">Conselhos e Protetores de Matches</p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-white/10">
          {chats.length === 0 ? (
            <div className="p-8 text-center text-slate-400 space-y-2">
              <span className="text-3xl block animate-bounce">💌</span>
              <p className="text-xs font-semibold">Dê match com um bichinho no Tinder para iniciar uma conversa imediata!</p>
            </div>
          ) : (
            chats.map(chat => {
              const isCurrent = chat.id === activeChatId;
              return (
                <button
                  key={chat.id}
                  onClick={() => onSelectChat(chat.id)}
                  className={`w-full text-left p-4 cursor-pointer flex gap-3 transition-all duration-150 ${
                    isCurrent ? 'bg-slate-800/40 border-l-4 border-orange-500 shadow-sm' : 'hover:bg-white/25 backdrop-blur-sm'
                  }`}
                >
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-orange-300 to-rose-400 border border-white/35 shrink-0 shadow-inner flex items-center justify-center text-lg">
                    {chat.petPhotoUrl ? (
                      <img
                        src={chat.petPhotoUrl}
                        alt={chat.petName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    ) : (
                      '🐾'
                    )}
                  </div>
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-white text-sm truncate">{chat.petName}</span>
                      {chat.unread && (
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0 shadow-[0_0_8px_#f43f5e]" title="Nova mensagem"></span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400 font-bold block truncate">Protetor: {chat.protectorName}</span>
                    <p className="text-xs text-slate-300 truncate mt-1 font-medium">
                      {chat.lastMessage}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Main Chat Conversation Container */}
      <div className={`flex-1 flex flex-col bg-white/15 backdrop-blur-md ${!activeChatId ? 'hidden md:flex justify-center items-center p-8' : 'flex'}`}>
        {activeChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 bg-slate-800/35 backdrop-blur-md border-b border-white/20 shadow-xs flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                {/* Back button for mobile */}
                <button
                  onClick={() => onSelectChat('')}
                  className="md:hidden text-orange-600 font-bold text-xs cursor-pointer border border-white/40 bg-slate-800/30 backdrop-blur-sm py-1.5 px-2.5 rounded-xl hover:bg-slate-800/50 pr-2 flex items-center"
                >
                  ◀ Voltar
                </button>

                <div className="w-11 h-11 rounded-full overflow-hidden bg-gradient-to-br from-orange-300 to-rose-400 border border-white/35 shrink-0 shadow-inner flex items-center justify-center text-lg">
                  {activeChat.petPhotoUrl ? (
                    <img
                      src={activeChat.petPhotoUrl}
                      alt={activeChat.petName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  ) : (
                    '🐾'
                  )}
                </div>
                <div>
                  <h4 className="font-display font-black text-white leading-tight text-sm">
                    {activeChat.petName} 🐾
                  </h4>
                  <span className="text-[10px] text-slate-550 block font-bold">Cuidador: {activeChat.protectorName}</span>
                </div>
              </div>

              {/* ACTION: Schedule visiting direct shortcut from chat */}
              <div className="flex gap-2">
                <button
                  onClick={() => onScheduleForPet(activeChat.petId)}
                  className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 border border-white/10 text-white font-bold text-xs py-2 px-3.5 rounded-xl cursor-pointer shadow-md hover:scale-[1.02] active:scale-[0.98] transition flex items-center gap-1.5"
                  id="btn_chat_schedule_visit"
                >
                  <FileClock size={13} className="stroke-[2.5]" />
                  <span className="hidden sm:inline">Marcar Visita</span>
                  <span className="sm:hidden">Agendar</span>
                </button>
                {correspondingPet && (
                  <a
                    href={`tel:${correspondingPet.protectorPhone}`}
                    className="p-2 border border-white/45 text-slate-300 hover:text-slate-300 bg-slate-800/30 hover:bg-white/55 backdrop-blur-sm rounded-xl transition cursor-pointer shadow-sm"
                    title={`Ligar para ${correspondingPet.protectorPhone}`}
                  >
                    <Phone size={14} />
                  </a>
                )}
              </div>
            </div>

            {/* Message Pane */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col bg-slate-50/20">
              <div className="self-center bg-amber-500/10 border border-amber-300/20 rounded-xl p-2.5 px-3.5 text-center text-[10px] text-amber-950 max-w-sm font-bold flex items-center gap-2 mb-2 shadow-xs backdrop-blur-sm">
                <AlertCircle size={14} className="shrink-0 text-amber-600 stroke-[2.5]" />
                <span>Combinem visitas em locais públicos para conhecer seu novo pet com total segurança!</span>
              </div>

              {initialLoading ? (
                <div className="flex-1 flex items-center justify-center">
                  <Loader2 size={24} className="animate-spin text-slate-400" />
                </div>
              ) : messages.map(msg => {
                const isMe = activeChat?.isDonor ? msg.sender === 'protector' : msg.sender === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed transition-all ${
                      isMe
                        ? 'bg-gradient-to-r from-orange-500 to-rose-500 border border-orange-400/20 text-white rounded-br-none self-end shadow-md font-semibold'
                        : 'bg-slate-900/50 border border-white/40 text-white rounded-bl-none self-start shadow-sm font-semibold backdrop-blur-sm'
                    }`}
                  >
                    <p className="whitespace-pre-line select-all">{msg.text}</p>
                    <div
                      className={`text-[9px] mt-1 text-right font-semibold ${
                        isMe ? 'text-white/80' : 'text-slate-400'
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input Bar */}
            <form onSubmit={handleSend} className="p-3 bg-slate-800/30 backdrop-blur-md border-t border-white/20 flex gap-2 shrink-0">
              <input
                type="text"
                placeholder={activeChat?.isDonor ? "Escreva sua resposta para o adotante..." : "Escreva sua pergunta para o protetor..."}
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-white/35 glass-input text-white text-xs font-bold focus:ring-4 focus:ring-orange-500/15 focus:outline-none focus:border-orange-500 transition-all"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 disabled:from-white/10 disabled:to-white/10 disabled:text-slate-400 text-white p-2.5 rounded-xl flex items-center justify-center cursor-pointer transition-all shrink-0 shadow border border-white/10"
              >
                <Send size={16} />
              </button>
            </form>
          </>
        ) : (
          <div className="text-center p-8 space-y-3">
            <div className="w-16 h-16 rounded-full bg-orange-500/10 border border-orange-200/25 flex items-center justify-center text-2xl text-orange-600 mx-auto animate-pulse">
              💬
            </div>
            <h4 className="font-display font-black text-white text-lg">Selecione uma Conversa</h4>
            <p className="text-slate-550 text-xs font-bold max-w-xs mx-auto leading-relaxed">
              Escolha uma conversa na barra lateral para falar diretamente com o protetor, tirar dúvidas de comportamento, agendar visitas ou vacinas.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
