import { create } from 'zustand';
import axios from 'axios';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  setAccessToken: (accessToken: string) => void;
  setRefreshToken: (refreshToken: string) => void;
  clearTokens: () => void;
  refreshAccessToken: () => Promise<boolean>;
  isAuthenticated: () => boolean;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null,
  refreshToken: typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null,

  setAccessToken: (accessToken) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessToken', accessToken);
    }
    set({ accessToken });
  },

  setRefreshToken: (refreshToken) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('refreshToken', refreshToken);
    }
    set({ refreshToken });
  },

  clearTokens: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    }
    set({ accessToken: null, refreshToken: null });
  },

  refreshAccessToken: async () => {
    try {
      const refreshToken = get().refreshToken;
      
      if (!refreshToken) {
        console.error('No refresh token available');
        get().clearTokens();
        return false;
      }

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/auth/refresh`,
        { refreshToken },
        { withCredentials: true } 
      );

      const { accessToken } = response.data;

      if (accessToken) {
        get().setAccessToken(accessToken);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error al refrescar token:', error);
      get().clearTokens();
      return false;
    }
  },

  isAuthenticated: () => {
    return !!get().accessToken;
  },

  logout: async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/auth/logout`,
        {},
        { withCredentials: true }
      );
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      get().clearTokens();
    }
  }
}));
