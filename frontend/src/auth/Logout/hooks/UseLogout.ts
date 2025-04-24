"use client";

import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/store/useAuth'; 
import { useRouter } from 'next/navigation';

export const useLogout = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const { token, clearToken } = useAuth();
  const router = useRouter();

  const logout = async () => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      if (!token) throw new Error('No token found');

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/auth/logout`,
        {token},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.message === 'Logout successful') {
        clearToken();
        setSuccess(true);
        router.push('/login');
      } else {
        throw new Error('Unexpected response from server');
      }
    } catch (err: any) {
      setError(err?.message ?? 'Logout error');
      console.error('Logout error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return { logout, isLoading, error, success };
};
