import axios from 'axios';
import { useAuthStore } from '../store/auth.store';

// Instantiate base client with Vite environment fallback
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5050/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach bearer tokens from Zustand state
axiosClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Capture 401 unauthorized and logout automatically
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Stale or invalid token - logout user and clear stores
      useAuthStore.getState().clearAuth();
      // Optional: window.location.href = '/login'; (Zustand routing protected routes will trigger re-render anyway)
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
