/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Species = 'dog' | 'cat' | 'rabbit' | 'bird' | 'hamster' | 'guinea_pig' | 'turtle' | 'ferret' | 'fish' | 'chinchilla' | 'horse' | 'pig';
export type Size = 'small' | 'medium' | 'large';
export type AgeGroup = 'cub' | 'young' | 'adult' | 'senior';
export type EnergyLevel = 'low' | 'medium' | 'high';

export interface Pet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  color?: string;
  age: string; // e.g., "3 meses", "1 ano e 2 meses"
  ageGroup: AgeGroup;
  size: Size;
  energy: EnergyLevel;
  temperament: string[]; // e.g. ["Dócil", "Brincalhão", "Protetor", "Calmo"]
  photoUrl: string;
  photoUrls?: string[];
  description: string;
  location: string; // city or neighborhood code, e.g. "São Paulo - Pinheiros"
  protectorName: string;
  protectorPhone: string;
  protectorEmail?: string;
  socializedWith: string[]; // e.g. ["Crianças", "Outros Cães", "Gatos"]
  isAdopted?: boolean;
}

export interface UserProfile {
  role?: 'adopter' | 'donor';
  name: string;
  email: string;
  phone: string;
  photoUrl?: string;
  location: string;
  residenceType: 'house' | 'apartment';
  hasYard: boolean;
  activeLevel: EnergyLevel;
  hasChildren: boolean;
  hasOtherPets: boolean;
  staysHome?: 'always' | 'sometimes' | 'rarely';
  travelAvailability?: boolean;
  preferredSpecies: Species | 'all';
  preferredSize: Size[];
  preferredAge: AgeGroup[];
  signUpCompleted: boolean;
  // Donor specific fields
  collectionAddress?: string;
  canDeliverPet?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'protector';
  text: string;
  timestamp: string; // "14:15"
}

export interface Chat {
  id: string;
  petId: string;
  petName: string;
  petPhotoUrl: string;
  protectorName: string;
  lastMessage: string;
  unread: boolean;
  messages: ChatMessage[];
  lastUpdated: string; // ISO string for sorting
  isDonor?: boolean;
}

export interface Appointment {
  id: string;
  petId: string;
  petName: string;
  petPhotoUrl: string;
  protectorName: string;
  location: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: 'pending' | 'confirmed' | 'cancelled' | 'contract_pending_adopter' | 'adopted';
  notes?: string;
  contractTerms?: string;
  isDonor?: boolean;
}
