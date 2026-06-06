import React from 'react';
import { Heart, MessageSquare, Calendar, User, PlusCircle, ClipboardList } from 'lucide-react';
import { UserProfile } from '../types';

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  unreadChatsCount: number;
  activeVisitsCount: number;
  userProfile: UserProfile;
}

export default function BottomNav({ currentTab, onTabChange, unreadChatsCount, activeVisitsCount, userProfile }: BottomNavProps) {
  if (!userProfile.signUpCompleted) return null;

  const isAdopter = userProfile.role === 'adopter';
  
  const allTabs = [
    { id: 'matching', label: 'Tinder', icon: Heart, show: isAdopter },
    { id: 'meus_pets', label: 'Doações', icon: ClipboardList, show: !isAdopter },
    { id: 'cadastrar', label: 'Anunciar', icon: PlusCircle, show: !isAdopter },
    { id: 'chats', label: 'Mensagens', icon: MessageSquare, badge: unreadChatsCount, show: true },
    { id: 'visitas', label: 'Visitas', icon: Calendar, badge: activeVisitsCount, show: true },
    { id: 'perfil', label: 'Perfil', icon: User, show: true },
  ];

  const visibleTabs = allTabs.filter(t => t.show);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 glass-panel md:rounded-t-3xl border-t border-white/10 bg-slate-900/80 backdrop-blur-xl shadow-2xl safe-area-pb pb-2 md:pb-0">
      <div className="max-w-md md:max-w-xl mx-auto flex justify-around items-center h-16 px-2">
        {visibleTabs.map(tab => {
          const isSelected = currentTab === tab.id;
          const IconComp = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center gap-1 min-w-[64px] h-full transition-all duration-200 cursor-pointer ${
                isSelected ? 'text-orange-400 font-extrabold translate-y-[-2px]' : 'text-slate-400 font-semibold hover:text-slate-200 hover:translate-y-[-1px]'
              }`}
            >
              <div className="relative">
                <IconComp size={isSelected ? 22 : 20} className={isSelected ? 'stroke-[2.5]' : 'stroke-2'} />
                {!!tab.badge && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-rose-500 text-white font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_8px_#f43f5e] border border-rose-400">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-wide">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
