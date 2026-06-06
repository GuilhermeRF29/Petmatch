/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Appointment, Pet, UserProfile } from '../types';
import { Calendar, Clock, MapPin, CheckCircle, FileText, AlertTriangle, MessageSquare, Trash, Plus, FileSignature } from 'lucide-react';

interface VisitsSectionProps {
  appointments: Appointment[];
  pets: Pet[];
  userProfile: UserProfile;
  onAddAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
  onCancelAppointment: (id: string) => void;
  onConfirmAppointment: (id: string) => void;
  onUpdateAppointment: (appt: Appointment) => void;
  onNavigateToChat: (petId: string) => void;
  activeSchedulingPet: Pet | null;
  onCancelScheduling: () => void;
}

export default function VisitsSection({
  appointments,
  pets,
  userProfile,
  onAddAppointment,
  onCancelAppointment,
  onConfirmAppointment,
  onUpdateAppointment,
  onNavigateToChat,
  activeSchedulingPet,
  onCancelScheduling
}: VisitsSectionProps) {
  
  // Local Booking Form State
  const [selectedPetId, setSelectedPetId] = useState(activeSchedulingPet?.id || '');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('14:00');
  const [bookingNotes, setBookingNotes] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [withoutCommitment, setWithoutCommitment] = useState(false);
  const [showForm, setShowForm] = useState(!!activeSchedulingPet);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle direct change of active scheduling pet prop
  React.useEffect(() => {
    if (activeSchedulingPet) {
      setSelectedPetId(activeSchedulingPet.id);
      setShowForm(true);
    }
  }, [activeSchedulingPet]);

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPetId) {
      setErrorMsg('Por favor, selecione qual pet deseja ir visitar.');
      return;
    }
    if (!bookingDate) {
      setErrorMsg('Por favor, informe uma data válida para a visita.');
      return;
    }
    if (!bookingTime) {
      setErrorMsg('Por favor, informe um horário para a visita.');
      return;
    }
    if (!acceptedTerms) {
      setErrorMsg('Você precisa aceitar os Termos de Responsabilidade para prosseguir.');
      return;
    }

    const matchedPet = pets.find(p => p.id === selectedPetId);
    if (!matchedPet) return;

    onAddAppointment({
      petId: matchedPet.id,
      petName: matchedPet.name,
      petPhotoUrl: matchedPet.photoUrl,
      protectorName: matchedPet.protectorName,
      location: matchedPet.location,
      date: bookingDate,
      time: bookingTime,
      notes: (withoutCommitment ? '[Sem compromisso inicial] ' : '') + bookingNotes
    });

    // Reset Form
    setSelectedPetId('');
    setBookingDate('');
    setBookingTime('14:00');
    setBookingNotes('');
    setAcceptedTerms(false);
    setWithoutCommitment(false);
    setShowForm(false);
    setErrorMsg('');
    onCancelScheduling();
  };

  // Format date helper for Portuguese look
  const formatFriendlyDate = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr + 'T00:00:00');
      return date.toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      
      {/* Header and Add Button */}
      <div className="flex justify-between items-center glass-panel p-5 rounded-[24px] border border-white/40 shadow-xl">
        <div>
          <h2 className="text-xl font-display font-black text-white flex items-center gap-2">
            <Calendar className="text-orange-600 shrink-0 stroke-[2.5]" size={22} />
            <span>Minhas Visitas & Encontros</span>
          </h2>
          <p className="text-xs text-slate-400 font-semibold mt-1">
            Gerencie datas, locais de adoção e horários agendados de forma interativa com as ONGs de resgate.
          </p>
        </div>

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 border border-white/15 text-white font-bold text-xs py-2.5 px-4 rounded-xl cursor-pointer shadow hover:shadow-lg transition shrink-0 hover:scale-[1.02]"
          >
            <Plus size={16} className="inline mr-1 stroke-[3]" />
            <span>Agendar Novo</span>
          </button>
        )}
      </div>

      {/* --- FORM CONTAINER: CREATE BOOKING --- */}
      {showForm && (
        <div className="glass-panel-heavy p-6 rounded-[32px] border border-white/45 shadow-2xl space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-white/20 pb-3">
            <h3 className="font-display font-black text-white text-base">
              📅 Reservar Data para Visita Presencial
            </h3>
            <button
              onClick={() => {
                setShowForm(false);
                onCancelScheduling();
                setErrorMsg('');
              }}
              className="text-slate-400 hover:text-slate-300 font-bold text-xs cursor-pointer"
            >
              Cancelar
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
              <AlertTriangle size={14} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleCreateBooking} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold">
            {/* 1. Pet Selector (disabled if passed as prop) */}
            <div className="space-y-1.5">
              <label className="text-slate-400 font-bold block uppercase">Quem você quer conhecer?</label>
              <select
                disabled={!!activeSchedulingPet}
                value={selectedPetId}
                onChange={e => setSelectedPetId(e.target.value)}
                className="w-full px-3.5 py-3 border border-white/35 rounded-xl glass-input text-white outline-none"
              >
                <option value="">Selecione um bichinho da lista...</option>
                {pets.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.species === 'dog' ? 'Cão' : 'Gato'} - {p.breed})
                  </option>
                ))}
              </select>
              {activeSchedulingPet && (
                <p className="text-[10px] text-slate-400 font-bold">Pet selecionado automaticamente via afinidade.</p>
              )}
            </div>

            {/* 2. Date Picker */}
            <div className="space-y-1.5">
              <label className="text-slate-400 font-bold block uppercase">Escolha a data da Visita</label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={bookingDate}
                onChange={e => setBookingDate(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-white/35 rounded-xl glass-input text-white outline-none"
              />
            </div>

            {/* 3. Time Slot */}
            <div className="space-y-1.5">
              <label className="text-slate-400 font-bold block uppercase">Horário desejável</label>
              <input
                type="time"
                value={bookingTime}
                onChange={e => setBookingTime(e.target.value)}
                className="w-full px-3.5 py-3 border border-white/35 rounded-xl glass-input text-white outline-none"
              />
            </div>

            {/* 4. Notes context message */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-slate-400 font-bold block uppercase">Aviso para o protetor (recomendações ou dúvidas)</label>
              <textarea
                placeholder="Ex: Quero levar meus pais para interagir também, ou tirar dúvidas de adaptação caso tenhamos outros animais em casa..."
                value={bookingNotes}
                onChange={e => setBookingNotes(e.target.value)}
                rows={2}
                className="w-full px-3.5 py-2.5 border border-white/35 glass-input rounded-xl focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 max-h-24 font-sans text-white"
              />
            </div>

            <div className="md:col-span-2 space-y-3 mt-2">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={withoutCommitment}
                  onChange={e => setWithoutCommitment(e.target.checked)}
                  className="mt-1 flex-shrink-0 w-4 h-4 rounded text-orange-500 focus:ring-orange-500 bg-slate-800 border-white/20"
                />
                <span className="text-slate-300 text-xs leading-relaxed">
                  Quero fazer uma visita sem compromisso. Desejo apenas conhecer o bichinho e brincar com ele, não posso garantir a adoção no mesmo dia.
                </span>
              </label>

              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={e => setAcceptedTerms(e.target.checked)}
                  className="mt-1 flex-shrink-0 w-4 h-4 rounded text-orange-500 focus:ring-orange-500 bg-slate-800 border-white/20"
                />
                <span className="text-slate-300 text-xs leading-relaxed">
                  Declaro sob <b>Termos de Responsabilidade</b> que em caso de adoção, me comprometo a cuidar, proteger, alimentar, e respeitar o animal por toda sua vida. Atesto que esta visita tem propósitos genuínos e pacíficos.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="md:col-span-2 w-full py-3 bg-gradient-to-r from-orange-500 via-pink-500 to-indigo-505 text-white font-display font-extrabold rounded-xl text-center shadow hover:shadow-lg transition cursor-pointer hover:scale-[1.01]"
            >
              Confirmar Agendamento Presencial 🐾
            </button>
          </form>
        </div>
      )}

      {/* --- LIST OF SCHEDULED APPOINTMENTS --- */}
      <div className="space-y-3">
        {appointments.length === 0 ? (
          <div className="p-12 text-center glass-panel border border-white/40 rounded-[24px] shadow-xl text-slate-400 space-y-3">
            <span className="text-4xl block animate-bounce">📅✨</span>
            <h4 className="font-display font-black text-white text-sm">Nenhuma visita agendada ainda</h4>
            <p className="text-xs max-w-sm mx-auto font-semibold leading-relaxed">
              Quando você encontrar o pet ideal ou der match no Tinder, agende uma data para ir conhecê-lo e preencher os questionários pessoais oficiais!
            </p>
          </div>
        ) : (
          appointments.map(appt => {
            const isConfirmed = appt.status === 'confirmed';
            const isCancelled = appt.status === 'cancelled';
            const isPendingContract = appt.status === 'contract_pending_adopter';
            const isAdopted = appt.status === 'adopted';

            return (
              <div
                key={appt.id}
                className={`glass-panel rounded-[24px] p-5 border shadow-lg transition-all relative overflow-hidden flex flex-col md:flex-row gap-5 items-stretch ${
                  isCancelled ? 'border-white/20 opacity-65' : isAdopted ? 'border-emerald-500/70 bg-emerald-500/20 ring-4 ring-emerald-500/10' : isConfirmed || isPendingContract ? 'border-emerald-500/35 bg-emerald-500/10' : 'border-orange-500/35 backdrop-blur-md'
                }`}
              >
                {/* Visual indicator stripe on the left */}
                <div className={`absolute top-0 bottom-0 left-0 w-2 ${
                  isCancelled ? 'bg-slate-400' : isAdopted ? 'bg-emerald-500' : isConfirmed || isPendingContract ? 'bg-emerald-300' : 'bg-gradient-to-b from-orange-400 to-rose-400'
                }`} />

                {/* Left Profile Avatar of pet */}
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden bg-white/20 border border-white/35 shrink-0 self-center shadow-md">
                  <img
                    src={appt.petPhotoUrl}
                    alt={appt.petName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Information segment */}
                <div className="flex-1 space-y-3 text-xs text-slate-300 font-semibold">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="font-display font-black text-white text-lg leading-tight">
                        Visita ao {appt.petName} {isAdopted ? '💖' : '🐾'}
                      </h4>
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-extrabold mt-0.5">
                        Protetor: {appt.protectorName}
                      </p>
                    </div>

                    {/* Status badge */}
                    <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-center ${
                      isCancelled
                        ? 'bg-slate-200/50 text-slate-600'
                        : isAdopted
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                        : isPendingContract
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 animate-pulse'
                        : isConfirmed
                        ? 'bg-emerald-100/10 text-emerald-400 border border-emerald-300/30'
                        : 'bg-orange-100/10 text-orange-400 border border-orange-300/30 animate-pulse'
                    }`}>
                      {isCancelled ? 'Cancelado' : isAdopted ? 'Membro da Família 💖' : isPendingContract ? 'Aguardando Assinatura 🖋️' : isConfirmed ? 'Confirmada 😸' : 'Pendente de Aprovação'}
                    </span>
                  </div>

                  {/* Visit Time and details grids */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] leading-tight font-bold">
                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Calendar size={13} className="text-orange-500 shrink-0 stroke-[2.5]" />
                      <span className="capitalize">{formatFriendlyDate(appt.date)}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-slate-300">
                      <Clock size={13} className="text-orange-500 shrink-0 stroke-[2.5]" />
                      <span>Às {appt.time} horas</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-slate-300 sm:col-span-2">
                      <MapPin size={13} className="text-rose-500 shrink-0 stroke-[2.5]" />
                      <span>{appt.location}</span>
                    </div>
                  </div>

                  {appt.notes && (
                    <div className="p-2.5 bg-slate-800/30 border border-white/20 rounded-xl flex items-start gap-1.5 text-[11px] text-slate-200 leading-normal">
                      <FileText size={13} className="shrink-0 text-slate-400 mt-0.5" />
                      <p>📝 <span className="font-extrabold text-white">Sua nota:</span> {appt.notes}</p>
                    </div>
                  )}
                  
                  {isPendingContract && !appt.isDonor && (
                    <div className="p-3 bg-blue-500/10 border border-blue-500/40 rounded-xl shadow mt-2">
                       <p className="text-blue-300 mb-2"><b>Passagem de Tutela:</b> O doador enviou o contrato de adoção e os termos atualizados. Por favor, analise e assine para oficializar a guarda do {appt.petName}!</p>
                       <button onClick={() => onUpdateAppointment({...appt, status: 'adopted'})} className="bg-blue-500 hover:bg-blue-600 text-white w-full py-2 rounded-lg cursor-pointer">Assinar & Finalizar Adoção 🐾</button>
                    </div>
                  )}

                  {isAdopted && (
                    <div className="p-3 bg-emerald-500/20 border border-emerald-500/30 rounded-xl shadow mt-2">
                       <p className="text-emerald-300 text-center"><b>Adoção legalmente oficializada digitalmente.</b> Parabéns pela nova família! 🎉</p>
                    </div>
                  )}
                </div>

                {/* Action panel triggers */}
                <div className="border-t md:border-t-0 md:border-l border-white/20 pt-4 md:pt-0 md:pl-5 flex md:flex-col justify-end md:justify-center gap-2 shrink-0 md:w-36 text-center text-xs font-semibold">
                  {!isCancelled && !isConfirmed && !isPendingContract && !isAdopted && appt.isDonor && (
                    <button
                      onClick={() => onConfirmAppointment(appt.id)}
                      className="flex-1 md:flex-none bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 hover:bg-emerald-500 hover:text-white py-2 px-3 rounded-xl transition cursor-pointer font-extrabold shadow-sm text-[11px]"
                    >
                      ✓ Confirmar
                    </button>
                  )}
                  
                  {isConfirmed && appt.isDonor && (
                    <button
                      onClick={() => onUpdateAppointment({...appt, status: 'contract_pending_adopter'})}
                      className="flex-1 md:flex-none bg-blue-600/30 hover:bg-blue-600 border border-blue-500/50 text-blue-300 hover:text-white py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition font-extrabold text-[11px] shadow-sm"
                      title="Enviar Contrato Digital"
                    >
                      <FileSignature size={14} />
                      <span>Gerar Contrato</span>
                    </button>
                  )}

                  {!isCancelled && !isAdopted && (
                    <button
                      onClick={() => onCancelAppointment(appt.id)}
                      className="flex-1 md:flex-none py-2 px-2 hover:bg-rose-500/15 text-rose-500 border border-white/10 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition font-extrabold text-[11px] shadow-sm bg-white/5"
                      title="Deletar compromisso"
                    >
                      <Trash size={13} className="stroke-[2.5]" />
                      <span>Cancelar</span>
                    </button>
                  )}

                  <button
                    onClick={() => onNavigateToChat(appt.petId)}
                    className="flex-1 md:flex-none py-2 bg-gradient-to-r from-orange-500/10 to-pink-500/10 hover:from-orange-500/20 hover:to-pink-500/20 border border-white/10 text-white rounded-xl flex items-center justify-center gap-1 cursor-pointer transition text-[11px] font-extrabold shadow-xs"
                  >
                    <MessageSquare size={13} className="text-orange-500 stroke-[2.5]" />
                    <span>Abrir Chat</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
