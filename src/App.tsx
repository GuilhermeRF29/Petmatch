import React, { useState, useEffect } from 'react';
import { Pet, UserProfile, Chat, Appointment, ChatMessage } from './types';
import { INITIAL_PETS } from './data';
import { api } from './api';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import UserProfileForm from './components/UserProfileForm';
import WelcomeScreen from './components/WelcomeScreen';
import SwipeCards from './components/SwipeCards';
import ChatSection from './components/ChatSection';
import VisitsSection from './components/VisitsSection';
import PetRegistryForm from './components/PetRegistryForm';
import MyPetsSection from './components/MyPetsSection';
import ProfileScreen from './components/ProfileScreen';
import RoleChoiceScreen from './components/RoleChoiceScreen';
import { Heart, Compass, HeartHandshake, Smile, CheckSquare } from 'lucide-react';

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  email: '',
  phone: '',
  location: '',
  residenceType: 'house',
  hasYard: true,
  activeLevel: 'medium',
  hasChildren: false,
  hasOtherPets: false,
  preferredSpecies: 'all',
  preferredSize: ['small', 'medium'],
  preferredAge: ['cub', 'young', 'adult'],
  signUpCompleted: false
};

export default function App() {
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [pets, setPets] = useState<Pet[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [likedPetIds, setLikedPetIds] = useState<string[]>([]);
  const [dislikedPetIds, setDislikedPetIds] = useState<string[]>([]);

  const [currentTab, setCurrentTab] = useState('matching');
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [activeSchedulingPet, setActiveSchedulingPet] = useState<Pet | null>(null);
  const [editingPet, setEditingPet] = useState<Pet | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(false);
  const [showRoleChoice, setShowRoleChoice] = useState(false);

  // --- CHECK SESSION AND LOAD DATA ON MOUNT ---
  useEffect(() => {
    async function init() {
      try {
        const user = await api.getMe();
        setUserProfile(user);
        setIsLoggedIn(true);
        setIsOnline(true);

        const [petsData, likedData, dislikedData, chatsData, apptsData] = await Promise.all([
          api.getPets(),
          api.getLiked(),
          api.getDisliked(),
          api.getChats(),
          api.getAppointments()
        ]);

        setPets(petsData);
        localStorage.setItem('petmatch_pets_v2', JSON.stringify(petsData));
        setLikedPetIds(likedData);
        setDislikedPetIds(dislikedData);
        setChats(chatsData.map((c: any) => ({ ...c, messages: [] })));
        setAppointments(apptsData);
      } catch {
        setIsOnline(false);
        loadFromLocalStorage();
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  function loadFromLocalStorage() {
    const savedProfile = localStorage.getItem('petmatch_profile_v2');
    if (savedProfile) {
      try {
        setUserProfile(JSON.parse(savedProfile));
        setIsLoggedIn(true);
      } catch (e) {
        console.error('Error loading profile', e);
      }
    }

    const savedPets = localStorage.getItem('petmatch_pets_v2');
    if (savedPets) {
      try {
        setPets(JSON.parse(savedPets));
      } catch (e) {
        setPets(INITIAL_PETS);
      }
    } else {
      setPets(INITIAL_PETS);
      localStorage.setItem('petmatch_pets_v2', JSON.stringify(INITIAL_PETS));
    }

    const savedLikes = localStorage.getItem('petmatch_liked_v2');
    if (savedLikes) {
      try { setLikedPetIds(JSON.parse(savedLikes)); } catch (e) { }
    }

    const savedDislikes = localStorage.getItem('petmatch_disliked_v2');
    if (savedDislikes) {
      try { setDislikedPetIds(JSON.parse(savedDislikes)); } catch (e) { }
    }

    const savedChats = localStorage.getItem('petmatch_chats_v2');
    if (savedChats) {
      try { setChats(JSON.parse(savedChats)); } catch (e) { }
    } else {
      const seedChats: Chat[] = [
        {
          id: 'chat_seed',
          petId: 'pet_2',
          petName: 'Bolinha',
          petPhotoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=600&auto=format&fit=crop',
          protectorName: 'Lar de Felinos (Carlos)',
          lastMessage: 'Oi! Vi que você adora gatinhos filhotes. Gostaria de agendar uma visita presencial para brincar com o Bolinha?',
          unread: true,
          messages: [
            {
              id: 'm1',
              sender: 'protector',
              text: 'Oi! Vi que você adora gatinhos filhotes. Gostaria de agendar uma visita presencial para brincar com o Bolinha? 🐾😻',
              timestamp: 'Ontem - 17:30'
            }
          ],
          lastUpdated: new Date(Date.now() - 3600000).toISOString()
        }
      ];
      setChats(seedChats);
      localStorage.setItem('petmatch_chats_v2', JSON.stringify(seedChats));
    }

    const savedAppointments = localStorage.getItem('petmatch_appointments_v2');
    if (savedAppointments) {
      try { setAppointments(JSON.parse(savedAppointments)); } catch (e) { }
    }
  }

  // --- REALTIME POLLING FOR CHATS & APPOINTMENTS ---
  useEffect(() => {
    if (!isLoggedIn || !isOnline) return;
    
    let cancelled = false;
    const interval = setInterval(async () => {
      try {
        const [chatsData, apptsData] = await Promise.all([
          api.getChats(),
          api.getAppointments()
        ]);
        if (cancelled) return;
        
        setChats(prev => {
          const newData = chatsData.map((c: any) => {
            const existing = prev.find(p => p.id === c.id);
            if (existing) {
              return { ...c, messages: existing.messages || [] };
            }
            return { ...c, messages: [] };
          });
          return JSON.stringify(prev) !== JSON.stringify(newData) ? newData : prev;
        });
        
        setAppointments(prev => {
          return JSON.stringify(prev) !== JSON.stringify(apptsData) ? apptsData : prev;
        });
      } catch (e: any) {
        if (e.message && (e.message.includes('autenticado') || e.message.includes('401'))) {
          setIsOnline(false);
          clearInterval(interval);
        }
      }
    }, 5000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [isLoggedIn, isOnline]);

  // --- SAVE HELPERS (dual: API + localStorage) ---
  async function saveProfile(updated: UserProfile) {
    setUserProfile(updated);
    localStorage.setItem('petmatch_profile_v2', JSON.stringify(updated));
    if (isOnline) {
      try {
        await api.updateProfile(updated);
      } catch (e) {
        console.error('Failed to sync profile', e);
      }
    }
  }

  async function saveLiked(likes: string[]) {
    setLikedPetIds(likes);
    localStorage.setItem('petmatch_liked_v2', JSON.stringify(likes));
  }

  async function saveDisliked(dislikes: string[]) {
    setDislikedPetIds(dislikes);
    localStorage.setItem('petmatch_disliked_v2', JSON.stringify(dislikes));
  }

  async function saveChats(updatedChats: Chat[]) {
    setChats(updatedChats);
    localStorage.setItem('petmatch_chats_v2', JSON.stringify(updatedChats));
  }

  async function saveAppointments(updatedAppts: Appointment[]) {
    setAppointments(updatedAppts);
    localStorage.setItem('petmatch_appointments_v2', JSON.stringify(updatedAppts));
  }

  // --- AUTH HANDLERS ---
  const handleRegister = async (name: string, email: string, password: string, phone: string) => {
    try {
      const user = await api.register({ name, email, password, phone, role: 'adopter' });
      setUserProfile({ ...DEFAULT_PROFILE, name: user.name, email: user.email, phone: user.phone, role: undefined });
      setIsLoggedIn(true);
      setIsOnline(true);
      setShowRoleChoice(true);
    } catch (err: any) {
      throw err;
    }
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      const user = await api.login({ email, password });
      const fullProfile = await api.getMe();
      setUserProfile(fullProfile);
      setIsLoggedIn(true);
      setIsOnline(true);

      const [petsData, likedData, dislikedData, chatsData, apptsData] = await Promise.all([
        api.getPets(),
        api.getLiked(),
        api.getDisliked(),
        api.getChats(),
        api.getAppointments()
      ]);

      setPets(petsData);
      localStorage.setItem('petmatch_pets_v2', JSON.stringify(petsData));
      setLikedPetIds(likedData);
      setDislikedPetIds(dislikedData);
      setChats(chatsData);
      setAppointments(apptsData);
    } catch (err: any) {
      throw err;
    }
  };

  const handleLogout = async () => {
    try {
      if (isOnline) await api.logout();
    } catch (e) {
      console.error('Logout error', e);
    }
    localStorage.clear();
    window.location.reload();
  };

  // --- HANDLERS ---
  const handleLikePet = async (pet: Pet) => {
    const nextLikes = [...likedPetIds, pet.id];
    saveLiked(nextLikes);

    if (isOnline) {
      const petIdNum = Number(pet.id);
      if (Number.isFinite(petIdNum)) {
      try {
          await api.saveMatch(petIdNum, true);
          const chatsData = await api.getChats();
          setChats(chatsData.map((c: any) => ({ ...c, messages: [] })));
          localStorage.setItem('petmatch_chats_v2', JSON.stringify(chatsData));
        } catch (e) {
          console.error('Failed to sync match', e);
        }
      }
    } else {
      const chatExists = chats.some(c => c.petId === pet.id);
      if (!chatExists) {
        const newChatId = `chat_${pet.id}`;
        const newChat: Chat = {
          id: newChatId,
          petId: pet.id,
          petName: pet.name,
          petPhotoUrl: pet.photoUrl,
          protectorName: pet.protectorName,
          lastMessage: `Oi ${userProfile.name}! Vi que deu match. Me diga qual a sua dúvida sobre o ${pet.name}!🐾`,
          unread: true,
          lastUpdated: new Date().toISOString(),
          messages: [
            {
              id: `msg_init_${pet.id}`,
              sender: 'protector',
              text: `Oi ${userProfile.name}! ✨ Que alegria ver o seu interesse pelo ${pet.name}! 🐾\nEu sou o(a) ${pet.protectorName}.\n\nEle está localizado em ${pet.location} e é extremamente dócil. Gostaria de agendar um passeio ou fazer uma visita com a família para interagir pessoalmente? Podemos combinar por aqui dócil!`,
              timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
            }
          ]
        };
        saveChats([newChat, ...chats]);
      }
    }
  };

  const handleDislikePet = async (pet: Pet) => {
    const nextDislikes = [...dislikedPetIds, pet.id];
    saveDisliked(nextDislikes);

    if (isOnline) {
      const petIdNum = Number(pet.id);
      if (Number.isFinite(petIdNum)) {
        try {
          await api.saveMatch(petIdNum, false);
        } catch (e) {
          console.error('Failed to sync dislike', e);
        }
      }
    }
  };

  const handleResetDeck = async () => {
    saveLiked([]);
    saveDisliked([]);
    if (isOnline) {
      try {
        await api.resetMatches();
      } catch (e) {
        console.error('Failed to reset matches', e);
      }
    }
  };

  const handleNavigateToChat = (petId: string) => {
    const chatId = chats.find(c => c.petId === petId)?.id || `chat_${petId}`;
    setActiveChatId(chatId);
    setCurrentTab('chats');

    const updatedChats = chats.map(c => {
      if (c.id === chatId) return { ...c, unread: false };
      return c;
    });
    saveChats(updatedChats);
  };

  const handleScheduleDirect = (pet: Pet) => {
    setActiveSchedulingPet(pet);
    setCurrentTab('visitas');
  };

  const handleCancelScheduling = () => {
    setActiveSchedulingPet(null);
  };

  const handleAddAppointment = async (apptData: Omit<Appointment, 'id' | 'status'>) => {
    if (isOnline) {
      const petIdNum = Number(apptData.petId);
      if (!Number.isFinite(petIdNum)) return;
      try {
        await api.createAppointment({
          petId: petIdNum,
          date: apptData.date,
          time: apptData.time,
          notes: apptData.notes || ''
        });
        const apptsData = await api.getAppointments();
        saveAppointments(apptsData);
      } catch (e) {
        console.error('Failed to create appointment', e);
      }
    } else {
      const newId = `appt_${Date.now()}`;
      const newAppointment: Appointment = {
        ...apptData,
        id: newId,
        status: 'pending'
      };
      const nextAppts = [newAppointment, ...appointments];
      saveAppointments(nextAppts);

      setTimeout(() => {
        setAppointments(prevAppts => {
          const approved = prevAppts.map(appt => {
            if (appt.id === newId) {
              return { ...appt, status: 'confirmed' as const };
            }
            return appt;
          });
          localStorage.setItem('petmatch_appointments_v2', JSON.stringify(approved));
          return approved;
        });

        setChats(prevChats => {
          const correspondingChat = prevChats.find(c => c.petId === apptData.petId);
          if (correspondingChat) {
            const confirmationMsg: ChatMessage = {
              id: `msg_sys_confirmed_${newId}`,
              sender: 'protector',
              text: `Visita Confirmada! 📅✨\nOi! Acabei de checar a nossa escala de cuidadores para o dia ${apptData.date.split('-').reverse().join('/')} às ${apptData.time} e deu tudo certo!\n\nEstaremos te esperando ansiosos em ${apptData.location} para você dar muito amor a ele! Qualquer alteração me avise!🐾❤️`,
              timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
            };

            const updated = prevChats.map(c => {
              if (c.id === correspondingChat.id) {
                return {
                  ...c,
                  messages: [...c.messages, confirmationMsg],
                  lastMessage: 'Agendamento de visita confirmado! 📅🐾',
                  unread: true,
                  lastUpdated: new Date().toISOString()
                };
              }
              return c;
            });
            localStorage.setItem('petmatch_chats_v2', JSON.stringify(updated));
            return updated;
          }
          return prevChats;
        });
      }, 3000);
    }
  };

  const handleCancelAppointment = async (id: string) => {
    if (isOnline) {
      const idNum = Number(id);
      if (!Number.isFinite(idNum)) return;
      try {
        await api.updateAppointment(idNum, { status: 'cancelled' });
        const apptsData = await api.getAppointments();
        saveAppointments(apptsData);
      } catch (e) {
        console.error('Failed to cancel appointment', e);
      }
    } else {
      const updated = appointments.map(appt => {
        if (appt.id === id) return { ...appt, status: 'cancelled' as const };
        return appt;
      });
      saveAppointments(updated);
    }
  };

  const handleConfirmAppointment = async (id: string) => {
    if (isOnline) {
      const idNum = Number(id);
      if (!Number.isFinite(idNum)) return;
      try {
        await api.updateAppointment(idNum, { status: 'confirmed' });
        const apptsData = await api.getAppointments();
        saveAppointments(apptsData);
      } catch (e) {
        console.error('Failed to confirm appointment', e);
      }
    } else {
      const updated = appointments.map(appt => {
        if (appt.id === id) return { ...appt, status: 'confirmed' as const };
        return appt;
      });
      saveAppointments(updated);
    }
  };

  const handleRegisterPet = async (newPetData: Omit<Pet, 'id'>) => {
    if (isOnline) {
      try {
        await api.createPet({
          name: newPetData.name,
          species: newPetData.species,
          breed: newPetData.breed,
          color: newPetData.color,
          age: newPetData.age,
          ageGroup: newPetData.ageGroup,
          size: newPetData.size,
          energy: newPetData.energy,
          temperament: newPetData.temperament,
          photoUrls: newPetData.photoUrls,
          description: newPetData.description,
          location: newPetData.location,
          protectorName: newPetData.protectorName,
          protectorPhone: newPetData.protectorPhone,
          socializedWith: newPetData.socializedWith
        });
        const petsData = await api.getPets();
        setPets(petsData);
        localStorage.setItem('petmatch_pets_v2', JSON.stringify(petsData));
      } catch (e) {
        console.error('Failed to register pet', e);
      }
    } else {
      const newId = `pet_${Date.now()}`;
      const newPet: Pet = {
        ...newPetData,
        id: newId,
        protectorEmail: userProfile.email
      };
      const nextPets = [newPet, ...pets];
      setPets(nextPets);
      localStorage.setItem('petmatch_pets_v2', JSON.stringify(nextPets));
    }
  };

  const handleDeletePet = async (petId: string) => {
    if (isOnline) {
      const idNum = Number(petId);
      if (!Number.isFinite(idNum)) return;
      try {
        await api.deletePet(idNum);
        const petsData = await api.getPets();
        setPets(petsData);
        localStorage.setItem('petmatch_pets_v2', JSON.stringify(petsData));
      } catch (e) {
        console.error('Failed to delete pet', e);
      }
    } else {
      const nextPets = pets.filter(p => p.id !== petId);
      setPets(nextPets);
      localStorage.setItem('petmatch_pets_v2', JSON.stringify(nextPets));
    }
  };

  const handleUpdatePet = async (id: string, updatedData: Omit<Pet, 'id'>) => {
    if (isOnline) {
      const idNum = Number(id);
      if (!Number.isFinite(idNum)) return;
      try {
        await api.updatePet(idNum, updatedData);
        const petsData = await api.getPets();
        setPets(petsData);
        localStorage.setItem('petmatch_pets_v2', JSON.stringify(petsData));
      } catch (e) {
        console.error('Failed to update pet', e);
      }
    } else {
      const nextPets = pets.map(p => p.id === id ? { ...updatedData, id, protectorEmail: userProfile.email } : p);
      setPets(nextPets);
      localStorage.setItem('petmatch_pets_v2', JSON.stringify(nextPets));
    }
  };

  const handleSwitchRole = () => {
    const newRole = userProfile.role === 'donor' ? 'adopter' : 'donor';
    saveProfile({ ...userProfile, role: newRole, signUpCompleted: true });
  };

  const handleSendMessage = (chatId: string, text: string) => {
    const targetChat = chats.find(c => c.id === chatId);
    if (!targetChat) return;

    if (isOnline) {
      api.sendMessage(chatId, text).catch(e => console.error('Failed to send message', e));
      return;
    }

    const timeNow = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `msg_user_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: timeNow
    };

    const updatedMessages = [...(targetChat.messages || []), userMsg];
    let updatedChats = chats.map(c => {
      if (c.id === chatId) {
        return {
          ...c,
          messages: updatedMessages,
          lastMessage: text,
          unread: false,
          lastUpdated: new Date().toISOString()
        };
      }
      return c;
    });
    saveChats(updatedChats);

    setTimeout(() => {
      const lower = text.toLowerCase();
      const defaultReply = `Que bacana! Adorei sua mensagem. 🐾 Nós nos preocupamos muito com o bem-estar do ${targetChat.petName}. Se você puder me contar um pouco se tem outros animais em casa ou crianças, facilitaria bastante o processo de guarda!`;
      let replyText = defaultReply;

      if (lower.includes('vacina') || lower.includes('vacinad') || lower.includes('remedio') || lower.includes('saúde') || lower.includes('saude')) {
        replyText = `Sim, com certeza! O ${targetChat.petName} está super forte e saudável! 💉 Tem a carteira vacinal em dia para a idade dele, já está vermifugado contra parasitas comuns e dócil contra raiva. Nós entregamos castrado ou com termo de castração subsidiado obrigatório!`;
      }
      else if (lower.includes('agendar') || lower.includes('visita') || lower.includes('combinar') || lower.includes('marcar') || lower.includes('ir ver') || lower.includes('encontrar')) {
        replyText = `Excelente iniciativa! Para nós organizarmos da forma mais segura, recomendo clicar no botão 'Marcar Visita' ou 'Agendar' ali em cima, no topo da nossa conversa. 📅 Escolha um dia de folga e o sistema reservará direto na nossa agenda de voluntários. Te esperamos!`;
      }
      else if (lower.includes('olá') || lower.includes('oi') || lower.includes('bom dia') || lower.includes('boa tarde') || lower.includes('tudo bem') || lower.includes('olá!')) {
        replyText = `Olá! Tudo ótimo por aqui, e melhor ainda agora sabendo do seu carinho pelo ${targetChat.petName}! 😍 Ele é fascinante. O que você gostaria de saber primeiro? Quer conversar sobre o comportamento ou ver as fotos da rotina dele?`;
      }
      else if (lower.includes('criança') || lower.includes('filho') || lower.includes('bebe') || lower.includes('pequeno')) {
        const petDetails = pets.find(p => p.id === targetChat.petId);
        replyText = petDetails?.socializedWith.includes('Crianças')
          ? `O ${targetChat.petName} absolutamente AMA crianças! É super paciente, dócil e adora brincar. Vai ser o melhor companheiro de estripulias dos pequenos! 🧒🐾`
          : `Como o ${targetChat.petName} passou por situações difíceis, ele prefere ambientes previsíveis. Ele convive melhor com adultos, por isso recomendamos paciência com crianças pequenas no início.`;
      }
      else if (lower.includes('outro') || lower.includes('cachorro') || lower.includes('gato') || lower.includes('bicho') || lower.includes('animais')) {
        replyText = `Com certeza! Geralmente, o processo de socialização lenta funciona muito bem. Ele é carinhoso. É legal vir nos visitar para conversarmos sobre a aproximação correta com seus pets atuais!`;
      }

      const botMsg: ChatMessage = {
        id: `msg_bot_${Date.now()}`,
        sender: 'protector',
        text: replyText,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      };

      setChats(prevChats => {
        const newer = prevChats.map(c => {
          if (c.id === chatId) {
            return {
              ...c,
              messages: [...c.messages, botMsg],
              lastMessage: replyText,
              unread: true,
              lastUpdated: new Date().toISOString()
            };
          }
          return c;
        });
        localStorage.setItem('petmatch_chats_v2', JSON.stringify(newer));
        return newer;
      });
    }, 1500);
  };

  const totalUnread = chats.filter(c => c.unread).length;
  const activeVisitsCount = appointments.filter(a => a.status === 'pending' || a.status === 'confirmed').length;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-gradient-to-tr from-orange-400 to-rose-400 rounded-3xl flex items-center justify-center mx-auto animate-pulse">
            <Heart size={36} className="text-white fill-current" />
          </div>
          <p className="text-slate-400 font-semibold animate-pulse">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent flex flex-col font-sans mb-16 md:mb-20">

      <Navbar
        onTabChange={(tab) => {
          setCurrentTab(tab);
          if (tab !== 'chats') setActiveChatId(null);
          if (tab !== 'cadastrar') setEditingPet(undefined);
        }}
        userProfile={userProfile}
        onSwitchRole={handleSwitchRole}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 md:py-4 flex flex-col justify-center h-full">
        {!isLoggedIn || !userProfile.role ? (
          showRoleChoice ? (
            <RoleChoiceScreen
              onSelectRole={(role) => {
                saveProfile({ ...userProfile, role });
                setShowRoleChoice(false);
                if (role === 'donor') setCurrentTab('meus_pets');
              }}
            />
          ) : (
            <WelcomeScreen
              onRegister={handleRegister}
              onLogin={async (email, password) => {
                await handleLogin(email, password);
              }}
              savedProfile={localStorage.getItem('petmatch_profile_v2') ? JSON.parse(localStorage.getItem('petmatch_profile_v2')!) : null}
              onOfflineContinue={(role) => {
                saveProfile({ ...userProfile, role });
                setIsLoggedIn(true);
              }}
              isOnline={isOnline}
            />
          )
        ) : !userProfile.signUpCompleted ? (
          <UserProfileForm
            initialProfile={userProfile}
            onSave={(profile) => {
              saveProfile({ ...profile, signUpCompleted: true });
              setCurrentTab(profile.role === 'donor' ? 'meus_pets' : 'matching');
            }}
            isOnboarding={true}
          />
        ) : (
          <div className="flex-1">
            {currentTab === 'matching' && (
              <div className="flex-1 flex flex-col items-center justify-center w-full h-full">
                <SwipeCards
                  pets={pets.filter(p => p.protectorEmail !== userProfile.email)}
                  userProfile={userProfile}
                  onLike={handleLikePet}
                  onDislike={handleDislikePet}
                  onScheduleDirect={handleScheduleDirect}
                  onNavigateToChat={handleNavigateToChat}
                  favorites={likedPetIds}
                  disliked={dislikedPetIds}
                  onResetDeck={handleResetDeck}
                />
              </div>
            )}

            {currentTab === 'meus_pets' && (
              <MyPetsSection
                pets={pets}
                userEmail={userProfile.email}
                onNavigateToTab={(tab) => {
                  if (tab === 'cadastrar') setEditingPet(undefined);
                  setCurrentTab(tab);
                }}
                onDeletePet={handleDeletePet}
                onEditPet={(pet) => {
                  setEditingPet(pet);
                  setCurrentTab('cadastrar');
                }}
              />
            )}

            {currentTab === 'chats' && (
              <div className="flex-1 h-full flex flex-col items-center justify-center w-full">
                <ChatSection
                  chats={chats}
                  activeChatId={activeChatId}
                  onSelectChat={(chatId) => {
                    setActiveChatId(chatId);
                    const updated = chats.map(c => {
                      if (c.id === chatId) return { ...c, unread: false };
                      return c;
                    });
                    saveChats(updated);
                  }}
                  onSendMessage={handleSendMessage}
                  onScheduleForPet={(petId) => {
                    const selectedPet = pets.find(p => p.id === petId) || null;
                    if (selectedPet) handleScheduleDirect(selectedPet);
                  }}
                  pets={pets}
                />
              </div>
            )}

            {currentTab === 'visitas' && (
              <VisitsSection
                appointments={appointments}
                pets={pets}
                userProfile={userProfile}
                onAddAppointment={handleAddAppointment}
                onCancelAppointment={handleCancelAppointment}
                onConfirmAppointment={handleConfirmAppointment}
                onUpdateAppointment={(updatedAppt) => {
                  const updated = appointments.map(appt => {
                    if (appt.id === updatedAppt.id) return updatedAppt;
                    return appt;
                  });
                  saveAppointments(updated);
                }}
                onNavigateToChat={handleNavigateToChat}
                activeSchedulingPet={activeSchedulingPet}
                onCancelScheduling={handleCancelScheduling}
              />
            )}

            {currentTab === 'cadastrar' && (
              <PetRegistryForm 
                initialData={editingPet}
                onRegister={(pet) => {
                  if (editingPet) {
                    handleUpdatePet(editingPet.id, pet);
                  } else {
                    handleRegisterPet(pet);
                  }
                  setEditingPet(undefined);
                  setCurrentTab('meus_pets');
                }} 
              />
            )}

            {currentTab === 'perfil' && (
              <ProfileScreen
                userProfile={userProfile}
                onSaveProfile={(updated) => saveProfile(updated)}
                onSwitchRole={handleSwitchRole}
                onLogout={handleLogout}
              />
            )}
          </div>
        )}
      </main>

      <BottomNav
        currentTab={currentTab}
        onTabChange={(tab) => {
          setCurrentTab(tab);
          if (tab !== 'chats') setActiveChatId(null);
          if (tab !== 'cadastrar') setEditingPet(undefined);
        }}
        unreadChatsCount={totalUnread}
        activeVisitsCount={activeVisitsCount}
        userProfile={userProfile}
      />
    </div>
  );
}
