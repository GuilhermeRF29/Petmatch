/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Pet, UserProfile, Size, AgeGroup } from '../types';
import { calculateMatchScore, SUGGESTED_TEMPERAMENTS, SPECIES_LABELS } from '../data';
import { Heart, X, Info, RotateCcw, Filter, Flame, MapPin, CheckCircle, Award } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform, useAnimation } from 'motion/react';
import { playSound } from '../lib/sounds';

interface SwipeCardsProps {
  pets: Pet[];
  userProfile: UserProfile;
  onLike: (pet: Pet) => void;
  onDislike: (pet: Pet) => void;
  onScheduleDirect: (pet: Pet) => void;
  onNavigateToChat: (petId: string) => void;
  favorites: string[]; // List of pet ids that user liked
  disliked: string[];  // List of pet ids that user was not interested in
  onResetDeck: () => void;
}

export default function SwipeCards({
  pets,
  userProfile,
  onLike,
  onDislike,
  onScheduleDirect,
  onNavigateToChat,
  favorites,
  disliked,
  onResetDeck
}: SwipeCardsProps) {
  // Filters State
  const [filterSpecies, setFilterSpecies] = useState<'all' | 'dog' | 'cat'>('all');
  const [filterSize, setFilterSize] = useState<Size | 'all'>('all');
  const [filterAge, setFilterAge] = useState<AgeGroup | 'all'>('all');
  const [filterTemperament, setFilterTemperament] = useState<string>('all');
  const [filterBreed, setFilterBreed] = useState<string>('all');
  const [filterColor, setFilterColor] = useState<string>('all');
  const [filterLocation, setFilterLocation] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Derive unique categories for select options
  const uniqueBreeds = useMemo(() => Array.from(new Set(pets.map(p => p.breed))).sort(), [pets]);
  const uniqueColors = useMemo(() => Array.from(new Set(pets.filter(p => p.color).map(p => p.color!))).sort(), [pets]);
  const uniqueLocations = useMemo(() => Array.from(new Set(pets.map(p => p.location.split(' - ')[0]))).sort(), [pets]); // Group by city

  // Cards state
  const [selectedPetForDetail, setSelectedPetForDetail] = useState<Pet | null>(null);
  const [matchScreenPet, setMatchScreenPet] = useState<Pet | null>(null);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleSwipeLeft = () => {
    if (!currentPet) return;
    playSound('swipeLeft');
    setSwipeDirection('left');
    setTimeout(() => {
      onDislike(currentPet);
      setSwipeDirection(null);
    }, 250);
  };

  const handleSwipeRight = () => {
    if (!currentPet) return;
    playSound('swipeRight');
    setSwipeDirection('right');
    setTimeout(() => {
      onLike(currentPet);
      // Simulating standard 65% match threshold to show matched overlay
      if (currentPet.matchScore >= 60) {
        playSound('match');
        setMatchScreenPet(currentPet);
      }
      setSwipeDirection(null);
    }, 250);
  };

  // Handle Drag End
  const handleDragEnd = (e: any, info: any) => {
    const isLike = info.offset.x > 100;
    const isDislike = info.offset.x < -100;

    if (isLike) {
      handleSwipeRight();
    } else if (isDislike) {
      handleSwipeLeft();
    }
  };
  const scoredPets = useMemo(() => {
    return pets.map(pet => {
      const matchResult = calculateMatchScore(userProfile, pet);
      return {
        ...pet,
        matchScore: matchResult.score,
        matchReasons: matchResult.reasons,
        dangerWarning: matchResult.dangerWarning
      };
    });
  }, [pets, userProfile]);

  const filteredPets = useMemo(() => {
    let list = scoredPets;

    // Filter out already swiped (either liked or disliked)
    list = list.filter(p => !favorites.includes(p.id) && !disliked.includes(p.id));

    // Specific filters selected by the UI
    if (filterSpecies !== 'all') {
      list = list.filter(p => p.species === filterSpecies);
    }
    if (filterSize !== 'all') {
      list = list.filter(p => p.size === filterSize);
    }
    if (filterAge !== 'all') {
      list = list.filter(p => p.ageGroup === filterAge);
    }
    if (filterTemperament !== 'all') {
      list = list.filter(p => p.temperament.includes(filterTemperament));
    }
    if (filterBreed !== 'all') {
      list = list.filter(p => p.breed === filterBreed);
    }
    if (filterColor !== 'all') {
      list = list.filter(p => p.color === filterColor);
    }
    if (filterLocation !== 'all') {
      list = list.filter(p => p.location.includes(filterLocation));
    }

    // Sort by compatibility score descending
    return list.sort((a, b) => b.matchScore - a.matchScore);
  }, [scoredPets, favorites, disliked, filterSpecies, filterSize, filterAge, filterTemperament, filterBreed, filterColor, filterLocation]);

  const currentPet = filteredPets[0];

// removed duplicate handle functions

  const cleanAllFilters = () => {
    setFilterSpecies('all');
    setFilterSize('all');
    setFilterAge('all');
    setFilterTemperament('all');
    setFilterBreed('all');
    setFilterColor('all');
    setFilterLocation('all');
  };

  const hasActiveFilters = filterSpecies !== 'all' || filterSize !== 'all' || filterAge !== 'all' || filterTemperament !== 'all' || filterBreed !== 'all' || filterColor !== 'all' || filterLocation !== 'all';

  return (
    <div className="w-full max-w-lg mx-auto relative px-4 flex flex-col">
      
      {/* Botão de Filtros */}
      <div className="w-full flex justify-between items-center mb-4">
        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
          <Flame className="text-orange-500 shrink-0" size={22} />
          <span>Encontre seu Match</span>
        </h2>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
            showFilters || hasActiveFilters
              ? 'bg-orange-500/10 border-orange-200 text-orange-600'
              : 'bg-slate-800/40 border-white/50 text-slate-600 hover:bg-slate-800/60 shadow-sm'
          }`}
        >
          <Filter size={14} />
          <span>Filtros</span>
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
          )}
        </button>
      </div>

      {/* Painel de Filtros Desdobrável */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full overflow-hidden glass-panel-heavy rounded-3xl p-5 mb-5 space-y-4 text-xs shadow-xl"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {/* Espécie */}
              <div className="space-y-1">
                <label className="text-slate-400 font-bold uppercase tracking-wide text-[10px]">Espécie</label>
                <select
                  value={filterSpecies}
                  onChange={(e) => setFilterSpecies(e.target.value as any)}
                  className="w-full px-2.5 py-2 glass-input rounded-xl outline-none text-white bg-slate-800"
                >
                  <option value="all" className="bg-slate-800">🐾 Todos</option>
                  {Object.entries(SPECIES_LABELS).map(([key, label]) => (
                    <option key={key} value={key} className="bg-slate-800">{label}</option>
                  ))}
                </select>
              </div>

              {/* Porte */}
              <div className="space-y-1">
                <label className="text-slate-400 font-bold uppercase tracking-wide text-[10px]">Porte</label>
                <select
                  value={filterSize}
                  onChange={(e) => setFilterSize(e.target.value as any)}
                  className="w-full px-2.5 py-2 glass-input rounded-xl outline-none text-white"
                >
                  <option value="all">📏 Qualquer Porte</option>
                  <option value="small">Pequeno</option>
                  <option value="medium">Médio</option>
                  <option value="large">Grande</option>
                </select>
              </div>

              {/* Idade */}
              <div className="space-y-1">
                <label className="text-slate-400 font-bold uppercase tracking-wide text-[10px]">Idade</label>
                <select
                  value={filterAge}
                  onChange={(e) => setFilterAge(e.target.value as any)}
                  className="w-full px-2.5 py-2 glass-input rounded-xl outline-none text-white"
                >
                  <option value="all">🐾 Qualquer Idade</option>
                  <option value="cub">Filhote</option>
                  <option value="young">Jovem</option>
                  <option value="adult">Adulto</option>
                  <option value="senior">Idoso</option>
                </select>
              </div>

              {/* Temperamento */}
              <div className="space-y-1">
                <label className="text-slate-400 font-bold uppercase tracking-wide text-[10px]">Temperamento</label>
                <select
                  value={filterTemperament}
                  onChange={(e) => setFilterTemperament(e.target.value)}
                  className="w-full px-2.5 py-2 glass-input rounded-xl outline-none text-white"
                >
                  <option value="all">❤️ Qualquer</option>
                  {SUGGESTED_TEMPERAMENTS.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Raça */}
              <div className="space-y-1">
                <label className="text-slate-400 font-bold uppercase tracking-wide text-[10px]">Raça</label>
                <select
                  value={filterBreed}
                  onChange={(e) => setFilterBreed(e.target.value)}
                  className="w-full px-2.5 py-2 glass-input rounded-xl outline-none text-white"
                >
                  <option value="all">🐕 Todas as Raças</option>
                  {uniqueBreeds.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Cor */}
              <div className="space-y-1">
                <label className="text-slate-400 font-bold uppercase tracking-wide text-[10px]">Cor</label>
                <select
                  value={filterColor}
                  onChange={(e) => setFilterColor(e.target.value)}
                  className="w-full px-2.5 py-2 glass-input rounded-xl outline-none text-white"
                >
                  <option value="all">🎨 Qualquer Cor</option>
                  {uniqueColors.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Local */}
              <div className="space-y-1 md:col-span-3 col-span-2">
                <label className="text-slate-400 font-bold uppercase tracking-wide text-[10px]">Localidade / Cidade</label>
                <select
                  value={filterLocation}
                  onChange={(e) => setFilterLocation(e.target.value)}
                  className="w-full px-2.5 py-2 glass-input rounded-xl outline-none text-white"
                >
                  <option value="all">📍 Qualquer Local</option>
                  {uniqueLocations.map(l => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-white/20 pt-3">
              <span className="text-slate-400 font-medium">{filteredPets.length} encontrado(s)</span>
              <button
                onClick={cleanAllFilters}
                className="text-orange-600 hover:text-orange-700 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={12} />
                <span>Limpar Filtros</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Tinder Card Deck */}
      <div className="relative w-full h-[55dvh] md:h-[60dvh] max-h-[520px] min-h-[340px] flex items-center justify-center">
        <AnimatePresence mode="popLayout">
          {currentPet ? (
            <motion.div
              key={currentPet.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={
                swipeDirection
                  ? {
                      x: swipeDirection === 'right' ? 350 : -350,
                      rotate: swipeDirection === 'right' ? 15 : -15,
                      opacity: 0,
                    }
                  : { x: 0, rotate: 0, opacity: 1, scale: 1 }
              }
              style={{ x, rotate, opacity }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={handleDragEnd}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.22 }}
              className="absolute w-full h-full glass-panel-heavy rounded-[32px] shadow-2xl border border-white/50 overflow-hidden select-none flex flex-col cursor-grab active:cursor-grabbing"
            >
              {/* Pet Photo */}
              <div className="relative h-2/3 w-full bg-slate-100 overflow-hidden">
                <img
                  src={currentPet.photoUrl}
                  alt={currentPet.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover pointer-events-none"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
                {!currentPet.photoUrl && (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-300 to-rose-400 text-7xl">
                    {currentPet.species === 'dog' ? '🐶' : '🐱'}
                  </div>
                )}

                {/* Compatibility Score badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-display font-bold py-1.5 px-3.5 rounded-full text-xs flex items-center gap-1 shadow-lg ring-2 ring-white/30">
                  <Award size={13} />
                  <span>{currentPet.matchScore}% de Afinidade</span>
                </div>

                {/* Species icon badge */}
                <div className="absolute top-4 right-4 bg-slate-800/40 backdrop-blur-md border border-white/30 shadow p-2 rounded-full w-9 h-9 flex items-center justify-center text-sm font-bold shadow-md">
                  {SPECIES_LABELS[currentPet.species]?.split(' ')[0] || '🐾'}
                </div>

                {/* Gradient indicator at bottom of photo representing breed & name */}
                <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent flex flex-col justify-end p-5 text-white">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-display font-bold text-2xl tracking-tight">
                      {currentPet.name}, <span className="font-normal text-lg">{currentPet.age}</span>
                    </h3>
                  </div>
                  <p className="text-slate-200 text-xs font-semibold tracking-wide mt-0.5">
                    {currentPet.breed} • {currentPet.location}
                  </p>
                </div>
              </div>

              {/* Card Footer Details */}
              <div className="p-4 flex-1 flex flex-col justify-between bg-slate-800/40 backdrop-blur-xl text-white">
                <div className="space-y-1.5">
                  {/* Dynamic Match Explanation Reason */}
                  {currentPet.matchReasons && currentPet.matchReasons.length > 0 && (
                    <div className="flex items-center gap-1.5 text-orange-700 bg-orange-500/10 border border-orange-500/10 p-2 rounded-xl text-xs font-bold">
                      <span className="text-sm">✨</span>
                      <p className="line-clamp-1">{currentPet.matchReasons[0]}</p>
                    </div>
                  )}

                  {/* Danger warning for apartments/children if needed */}
                  {currentPet.dangerWarning && (
                    <div className="flex items-center gap-1.5 text-amber-700 bg-amber-500/10 p-1.5 px-2 rounded-xl text-[11px] font-semibold leading-none border border-amber-500/10">
                      <span className="text-xs shrink-0">⚠️</span>
                      <p className="line-clamp-1">{currentPet.dangerWarning}</p>
                    </div>
                  )}

                  {/* Temperament Tags */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {currentPet.temperament.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className="bg-slate-800/60 text-white border border-white/40 shadow-sm font-semibold text-[10px] px-2.5 py-1 rounded-full transition"
                      >
                        ⚡ {tag}
                      </span>
                    ))}
                    <span className="bg-orange-500/10 text-orange-700 border border-orange-500/10 font-extrabold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {currentPet.size === 'small' ? 'Porte Peq.' : currentPet.size === 'medium' ? 'Porte Méd.' : 'Porte Gde.'}
                    </span>
                  </div>
                </div>

                {/* More info trigger */}
                <button
                  onClick={() => setSelectedPetForDetail(currentPet)}
                  className="w-full text-center text-xs font-bold text-slate-400 hover:text-white py-1 flex items-center justify-center gap-1 mt-1 cursor-pointer transition border-t border-white/20 pt-2"
                >
                  <Info size={13} />
                  <span>Ver Detalhes e História</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full glass-panel-heavy rounded-[32px] border border-white/40 shadow-2xl p-8 text-center flex flex-col justify-center items-center gap-5 space-y-2 h-[380px]"
            >
              <div className="text-5xl">👋🐾</div>
              <h3 className="font-display font-bold text-xl text-white">Uau, novos baralhos em breve!</h3>
              <p className="text-slate-400 text-sm max-w-xs mx-auto font-medium">
                Você já avaliou todos os animais disponíveis com as preferências atuais! Altere os filtros ou clique para reiniciar seu deck.
              </p>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={onResetDeck}
                  className="bg-slate-800/60 hover:bg-slate-700/80 border border-white/40 text-white font-bold text-xs py-2 px-4 rounded-xl transition cursor-pointer flex items-center gap-1 shadow-sm"
                >
                  <RotateCcw size={14} />
                  <span>Reiniciar Baralho</span>
                </button>
                {hasActiveFilters && (
                  <button
                    onClick={cleanAllFilters}
                    className="bg-orange-500/10 hover:bg-orange-500/20 border border-orange-200/40 text-orange-700 font-bold text-xs py-2 px-4 rounded-xl transition cursor-pointer"
                  >
                    Excluir Filtros
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tinder Control Buttons (Only if pet is active) */}
      {currentPet && (
        <div className="flex items-center gap-6 mt-6 w-full justify-center">
          {/* Dislike button */}
          <button
            onClick={handleSwipeLeft}
            className="w-14 h-14 rounded-full bg-slate-800/50 backdrop-blur-md border border-white/50 shadow-lg hover:shadow-xl hover:bg-slate-900/60 hover:scale-105 active:scale-95 flex items-center justify-center text-slate-600 hover:text-rose-600 cursor-pointer transition shadow-md"
            title="Não tenho interesse"
            id="btn_swipe_left"
          >
            <X size={26} className="stroke-[3]" />
          </button>

          {/* Quick Schedule direct button */}
          <button
            onClick={() => onScheduleDirect(currentPet)}
            className="px-5 py-3 bg-slate-900/50 backdrop-blur-md hover:bg-slate-700/80 border border-white/40 rounded-full text-xs font-bold text-orange-600 flex items-center gap-1 cursor-pointer transition shadow-md hover:shadow-lg"
            title="Agendar Visita"
            id="btn_swipe_schedule"
          >
            🗓️ <span>Agendar visita</span>
          </button>

          {/* Like button */}
          <button
            onClick={handleSwipeRight}
            className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center text-white cursor-pointer transition animate-heart-pulse border border-white/20"
            title="Gostei! Quero Match"
            id="btn_swipe_right"
          >
            <Heart size={26} className="fill-current stroke-[2.5]" />
          </button>
        </div>
      )}

      {/* --- Overlay Modal: DEU MATCH! --- */}
      <AnimatePresence>
        {matchScreenPet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-md z-50 flex flex-col justify-center items-center p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="bg-gradient-to-b from-slate-900/95 via-purple-950/95 to-slate-950/95 p-8 rounded-3xl max-w-md w-full border border-white/15 shadow-2xl relative space-y-6"
            >
              {/* Confetti decoration */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-5xl animate-bounce">
                🎉🐕🐈💨
              </div>

              <div>
                <span className="text-xs text-orange-400 font-bold uppercase tracking-widest block mb-1">Aventura de Amor</span>
                <h3 className="font-display font-extrabold text-white text-3xl tracking-tight">Deu Match!</h3>
                <p className="text-slate-200 text-sm mt-1">
                  Você e <span className="text-orange-400 font-bold">{matchScreenPet.name}</span> parecem ter encontrado uma conexão perfeita!
                </p>
              </div>

              {/* Circular Avatar Frames Side by Side */}
              <div className="flex justify-center items-center gap-4 py-3">
                {/* User avatar */}
                <div className="w-20 h-20 rounded-full border-4 border-white/50 shadow-xl overflow-hidden bg-white/10 scale-100 hover:scale-105 transition-transform shrink-0">
                  <div className="w-full h-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white font-display text-2xl font-bold">
                    {userProfile.name[0] || 'U'}
                  </div>
                </div>

                {/* Sparkling Love heart */}
                <div className="bg-orange-500 p-2.5 rounded-full text-white animate-heart-pulse ring-4 ring-orange-500/20 shrink-0 z-10 -mx-3">
                  <Heart size={20} className="fill-current" />
                </div>

                {/* Pet avatar */}
                <div className="w-20 h-20 rounded-full border-4 border-white/50 shadow-xl overflow-hidden bg-gradient-to-br from-orange-300 to-rose-400 scale-100 hover:scale-105 transition-transform shrink-0 flex items-center justify-center text-3xl">
                  {matchScreenPet.photoUrl ? (
                    <img
                      src={matchScreenPet.photoUrl}
                      alt={matchScreenPet.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  ) : (
                    matchScreenPet.species === 'dog' ? '🐶' : '🐱'
                  )}
                </div>
              </div>

              {/* Details of compatibility */}
              <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-left text-xs text-slate-300 space-y-2">
                <div className="flex items-center gap-1.5 text-orange-400 font-semibold uppercase tracking-wider text-[10px]">
                  <CheckCircle size={12} />
                  <span>Pontos fortes do match</span>
                </div>
                <ul className="space-y-1 list-disc list-inside">
                  {matchScreenPet.matchReasons && matchScreenPet.matchReasons.map((reason, i) => (
                    <li key={i}>{reason}</li>
                  ))}
                </ul>
              </div>

              {/* Match CTA buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => {
                    const petId = matchScreenPet.id;
                    setMatchScreenPet(null);
                    onNavigateToChat(petId);
                  }}
                  className="w-full cursor-pointer py-3.5 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-650 text-white font-display font-bold rounded-xl tracking-wide text-sm shadow-md transition-all hover:scale-[1.02]"
                >
                  💬 Iniciar Conversa no Chat
                </button>

                <button
                  onClick={() => {
                    const temp = matchScreenPet;
                    setMatchScreenPet(null);
                    onScheduleDirect(temp);
                  }}
                  className="w-full cursor-pointer py-3 bg-white/10 hover:bg-white/15 text-white font-display font-semibold rounded-xl text-sm transition"
                >
                  📅 Agendar Visita Direta
                </button>

                <button
                  onClick={() => setMatchScreenPet(null)}
                  className="w-full cursor-pointer py-2 text-slate-400 hover:text-slate-200 text-xs transition"
                >
                  Continuar Navegando
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Detail Modal when clicking "Ver Detalhes" --- */}
      <AnimatePresence>
        {selectedPetForDetail && (
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-end md:items-center justify-center p-0 md:p-4">
            <motion.div
              initial={{ y: 200, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 200, opacity: 0 }}
              className="bg-slate-900/60 backdrop-blur-2xl ring-1 ring-white/10 w-full max-w-lg md:rounded-3xl rounded-t-3xl overflow-hidden shadow-2xl max-h-[90dvh] flex flex-col border border-white/50"
            >
              <div className="relative h-64 md:h-72 shrink-0 flex items-center justify-center bg-gradient-to-br from-orange-200 to-rose-300 text-7xl">
                {selectedPetForDetail.photoUrl ? (
                  <img
                    src={selectedPetForDetail.photoUrl}
                    alt={selectedPetForDetail.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover absolute inset-0"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                ) : (
                  selectedPetForDetail.species === 'dog' ? '🐶' : '🐱'
                )}
                <button
                  onClick={() => setSelectedPetForDetail(null)}
                  className="absolute top-4 right-4 cursor-pointer bg-slate-950/60 hover:bg-slate-950/80 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-md"
                >
                  ✕
                </button>
                <div className="absolute bottom-4 left-4 bg-slate-950/70 backdrop-blur-sm border border-white/20 text-white px-3 py-1.5 rounded-full text-xs flex items-center gap-1 font-semibold">
                  <span>{selectedPetForDetail.species === 'dog' ? '🐶 Cão' : '🐱 Gato'}</span>
                </div>
              </div>

              {/* Scrollable specs */}
              <div className="p-6 overflow-y-auto space-y-5 text-sm flex-1 max-h-[450px]">
                <div>
                  <h3 className="font-display font-extrabold text-slate-300 text-2xl tracking-tight">
                    {selectedPetForDetail.name}
                  </h3>
                  <p className="text-slate-400 text-xs mt-0.5 font-semibold">{selectedPetForDetail.breed} • {selectedPetForDetail.location}</p>
                </div>

                {/* Specs grids */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-slate-800/50 p-2.5 rounded-xl border border-white/40 shadow-sm">
                    <span className="text-slate-400 block pb-0.5 font-medium">Idade</span>
                    <span className="font-bold text-white">{selectedPetForDetail.age}</span>
                  </div>
                  <div className="bg-slate-800/50 p-2.5 rounded-xl border border-white/40 shadow-sm">
                    <span className="text-slate-400 block pb-0.5 font-medium">Porte</span>
                    <span className="font-bold text-white">
                      {selectedPetForDetail.size === 'small' ? 'Pequeno' : selectedPetForDetail.size === 'medium' ? 'Médio' : 'Grande'}
                    </span>
                  </div>
                  <div className="bg-slate-800/50 p-2.5 rounded-xl border border-white/40 shadow-sm">
                    <span className="text-slate-400 block pb-0.5 font-medium">Energia</span>
                    <span className="font-bold text-white uppercase">
                      {selectedPetForDetail.energy === 'low' ? 'Baixa' : selectedPetForDetail.energy === 'medium' ? 'Média' : 'Alta'}
                    </span>
                  </div>
                </div>

                {/* Compatibility reasons in detail */}
                <div className="p-4 bg-orange-500/10 border border-orange-500/15 rounded-2xl space-y-2">
                  <span className="text-xs text-orange-700 font-bold uppercase tracking-wider block">Índice Match: {selectedPetForDetail.matchScore}%</span>
                  <div className="space-y-1.5">
                    {selectedPetForDetail.matchReasons && selectedPetForDetail.matchReasons.map((reason, idx) => (
                      <div key={idx} className="flex gap-2 items-start text-xs text-slate-300">
                        <span className="text-orange-500 font-bold">✓</span>
                        <p className="font-medium">{reason}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bio Description */}
                <div className="space-y-1.5">
                  <span className="text-xs text-slate-400 uppercase font-bold block tracking-wide">Minha história</span>
                  <p className="text-slate-300 leading-relaxed text-xs md:text-sm font-medium">
                    {selectedPetForDetail.description}
                  </p>
                </div>

                {/* Temperament and social attributes */}
                <div className="space-y-2">
                  <span className="text-xs text-slate-400 uppercase font-bold block tracking-wide">Temperamento</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPetForDetail.temperament.map(t => (
                      <span key={t} className="bg-slate-800/60 border border-white/40 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-sm">⚡ {t}</span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs text-slate-400 uppercase font-bold block tracking-wide">Socializa bem com</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPetForDetail.socializedWith.map(s => (
                      <span key={s} className="bg-orange-500/10 border border-orange-500/15 text-orange-700 px-3 py-1 rounded-full text-xs font-bold">🤝 {s}</span>
                    ))}
                  </div>
                </div>

                {/* Protector Details */}
                <div className="p-4 bg-slate-800/60 border border-white/40 rounded-2xl flex items-center justify-between text-xs shadow-sm">
                  <div className="space-y-0.5">
                    <span className="text-slate-400 block uppercase tracking-wide font-bold text-[9px]">Cuidador / Protetor</span>
                    <span className="font-extrabold text-white block text-sm">{selectedPetForDetail.protectorName}</span>
                    <span className="text-slate-600 font-medium">{selectedPetForDetail.location}</span>
                  </div>
                  <a
                    href={`tel:${selectedPetForDetail.protectorPhone}`}
                    className="bg-slate-800 hover:bg-slate-700/80 text-white font-bold border border-white/60 p-2.5 rounded-xl text-center shadow-sm cursor-pointer transition"
                  >
                    📞 Telefonar
                  </a>
                </div>
              </div>

              {/* Direct Booking CTA from modal */}
              <div className="p-4 bg-slate-800/40 backdrop-blur-md border-t border-white/30 shrink-0 flex gap-3">
                <button
                  onClick={() => setSelectedPetForDetail(null)}
                  className="px-4 py-3 border border-white/50 text-slate-300 font-bold rounded-xl text-sm bg-slate-800/60 hover:bg-slate-900/60 cursor-pointer transition shadow-sm"
                >
                  Voltar
                </button>
                <button
                  onClick={() => {
                    const temp = selectedPetForDetail;
                    setSelectedPetForDetail(null);
                    onScheduleDirect(temp);
                  }}
                  className="flex-1 cursor-pointer py-3 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-display font-bold rounded-xl text-sm text-center shadow-lg transition-transform hover:scale-[1.01]"
                >
                  🗓️ Agendar Visita com Protetor
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
