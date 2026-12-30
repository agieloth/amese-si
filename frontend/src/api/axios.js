import axios from 'axios';

// Défini dans .env.development (local) et .env.production (Vercel)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Ajoute automatiquement le token JWT à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Session expirée : retour à la page de connexion.
// Exception : un 401 sur /auth/login est un mauvais mot de passe,
// la page de connexion affiche elle-même l'erreur.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLogin = error.config?.url?.includes('/auth/login');
    if (error.response?.status === 401 && !isLogin) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Message renvoyé par le backend ({ error: "..." }), sinon message par défaut
export const getErrorMessage = (error, fallback) =>
  error.response?.data?.error || fallback;

export default api;