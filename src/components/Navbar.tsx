/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Repeat } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  onTabChange: (tab: string) => void;
  userProfile: UserProfile;
  onSwitchRole: () => void;
}

export default function Navbar({
  onTabChange,
  userProfile,
  onSwitchRole,
}: NavbarProps) {
  
  return (
    <nav className="glass-panel sticky top-0 z-40 shadow-lg shrink-0 border-b border-white/10 bg-slate-900/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Brand */}
          <div
            onClick={() => userProfile.signUpCompleted && onTabChange(userProfile.role === 'donor' ? 'meus_pets' : 'matching')}
            className={`flex items-center gap-3 cursor-pointer ${!userProfile.signUpCompleted ? 'pointer-events-none' : ''}`}
            id="brand_logo"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-lg transition-transform hover:scale-105 border border-white/10">
              <span className="text-white text-xl">🐾</span>
            </div>
            <h1 className="text-2xl font-display font-black tracking-tight text-white">
              PetMatch
            </h1>
            <span className="text-[10px] bg-orange-500/20 text-orange-400 font-extrabold px-2 py-0.5 rounded-full leading-none hidden sm:inline-block border border-orange-500/30 uppercase tracking-widest">
              {userProfile.role === 'donor' ? 'Protetor' : 'Adoção'}
            </span>
          </div>

          {/* Role Switcher removed from here as requested */}

        </div>
      </div>
    </nav>
  );
}
