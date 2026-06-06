const BASE_URL = '/api';

async function request(endpoint, options = {}) {
  const config = {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  };

  if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body);
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, config);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || `Erro ${res.status}`);
  }

  return data;
}

export const api = {
  // Auth
  register: (data) => request('/auth/register', { method: 'POST', body: data }),
  login: (data) => request('/auth/login', { method: 'POST', body: data }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  getMe: () => request('/auth/me'),
  updateProfile: (data) => request('/auth/profile', { method: 'PUT', body: data }),

  // Pets
  getPets: () => request('/pets'),
  getPet: (id) => request(`/pets/${id}`),
  createPet: (data) => request('/pets', { method: 'POST', body: data }),
  updatePet: (id, data) => request(`/pets/${id}`, { method: 'PUT', body: data }),
  getMyPets: () => request('/pets/my/list'),
  deletePet: (id) => request(`/pets/${id}`, { method: 'DELETE' }),

  // Matches
  saveMatch: (petId, liked) => request('/matches', { method: 'POST', body: { petId, liked } }),
  getLiked: () => request('/matches/liked'),
  getDisliked: () => request('/matches/disliked'),
  resetMatches: () => request('/matches/reset', { method: 'DELETE' }),

  // Chats
  getChats: () => request('/chats'),
  getMessages: (chatId) => request(`/chats/${chatId}/messages`),
  sendMessage: (chatId, text) => request(`/chats/${chatId}/messages`, { method: 'POST', body: { text } }),

  // Appointments
  getAppointments: () => request('/appointments'),
  createAppointment: (data) => request('/appointments', { method: 'POST', body: data }),
  updateAppointment: (id, data) => request(`/appointments/${id}`, { method: 'PATCH', body: data }),

  // AI Config
  getAiConfig: () => request('/ai-config'),
  updateAiConfig: (data) => request('/ai-config', { method: 'PUT', body: data }),

  // Health
  health: () => request('/health')
};
