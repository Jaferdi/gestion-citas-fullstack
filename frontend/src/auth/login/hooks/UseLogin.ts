"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useAuth } from '@/store/useAuth'; // ajusta la ruta según tu estructura

const useLoginAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const { setToken } = useAuth();

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/auth/login`,
        { email, password },
        { headers: { 'Content-Type': 'application/json' } }
      );

      const data = response.data;
      setIsAuthenticated(true);
      setToken(data.token);
      console.log(data.token); // guarda el token en Zustand
      router.push('/prima');
      
      return data.token;
    } catch (error: any) {
      console.error('Login error:', error.response?.data ?? error.message);
      throw new Error('Login failed');
    }
  };

  return { login, isAuthenticated };
};

export default useLoginAuth;
