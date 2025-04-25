import { create } from 'zustand';
import axios from 'axios';

interface AuthState {
  accessToken: string | null;
  setAccessToken: (accessToken: string) => void;
  clearToken: () => void;
  refreshAccessToken: () => Promise<boolean>;
  isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,

  setAccessToken: (accessToken) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', accessToken);
    }
    set({ accessToken });
  },

  clearToken: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
    }
    set({ accessToken: null });
  },

  refreshAccessToken: async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/auth/refresh`,
        {},
        { withCredentials: true } 
      );

      const { accessToken } = response.data;

      if (accessToken) {
        set({ accessToken });
        localStorage.setItem('accessToken', accessToken);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error al refrescar token:', error);
      get().clearToken();
      return false;
    }
  },

  isAuthenticated: () => {
    return !!get().accessToken || !!localStorage.getItem('accessToken');
  }
}));
