import { create } from 'zustand';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { DecodedJwtToken } from '@/domain/interfaces/JwtToken';

const decodeToken = (token: string): DecodedJwtToken | null => {
  try {
    return jwtDecode<DecodedJwtToken>(token);
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
};

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  setAccessToken: (accessToken: string) => void;
  setRefreshToken: (refreshToken: string) => void;
  clearTokens: () => void;
  refreshAccessToken: () => Promise<boolean>;
  isAuthenticated: () => boolean;
  logout: () => Promise<void>;
  getUserRole: () => string | null;
  isTokenExpired: () => boolean;
  autoRefreshToken: () => Promise<boolean>;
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

  isAuthenticated: () => !!get().accessToken,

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
  },
  getUserRole: () => {
    const accessToken = get().accessToken;
    if (!accessToken) return null;

    const decodedToken = decodeToken(accessToken);
    return decodedToken?.role ?? null;
  },

  isTokenExpired: () => {
    const accessToken = get().accessToken;
    if (!accessToken) return true;

    const decodedToken = decodeToken(accessToken);
    const currentTime = Math.floor(Date.now() / 1000);
    return decodedToken?.exp ? decodedToken.exp < currentTime : true;
  },
  autoRefreshToken: async () => {
    const accessToken = get().accessToken;
    if (!accessToken) return false;
    
    const decodedToken = decodeToken(accessToken);
    if (!decodedToken?.exp) return false;
    
    const currentTime = Math.floor(Date.now() / 1000);
    const refreshThreshold = 30 * 60; 
    
    if (decodedToken.exp - currentTime < refreshThreshold) {
      const success = await get().refreshAccessToken();
      if (!success) {
        get().clearTokens();
        return false;
      }
    }
    return true;
  }
}));
