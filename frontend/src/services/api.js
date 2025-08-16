import axios from 'axios';

/**
 * Service API pour communiquer avec le backend Fastify
 * Gère l'authentification JWT et les appels REST
 */

// Configuration de base d'Axios
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT automatiquement
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs de réponse
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si le token est expiré, rediriger vers la connexion
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/connexion';
    }
    return Promise.reject(error);
  }
);

/**
 * Services d'authentification
 */
export const authAPI = {
  // Inscription
  inscription: async (donnees) => {
    const response = await api.post('/auth/inscription', donnees);
    return response.data;
  },

  // Connexion
  connexion: async (donnees) => {
    const response = await api.post('/auth/connexion', donnees);
    return response.data;
  },

  // Vérifier le token
  verifierToken: async () => {
    const response = await api.get('/auth/verifier-token');
    return response.data;
  },
};

/**
 * Services des tâches
 */
export const todoAPI = {
  // Récupérer toutes les tâches
  obtenirTaches: async () => {
    const response = await api.get('/todos');
    return response.data;
  },

  // Créer une tâche
  creerTache: async (donnees) => {
    const response = await api.post('/todos', donnees);
    return response.data;
  },

  // Mettre à jour une tâche
  mettreAJourTache: async (id, donnees) => {
    const response = await api.put(`/todos/${id}`, donnees);
    return response.data;
  },

  // Supprimer une tâche
  supprimerTache: async (id) => {
    const response = await api.delete(`/todos/${id}`);
    return response.data;
  },
};

export default api;
