"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const useLoginAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const login = async (email: string, password: string) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Invalid credentials');
      }

      const data = await response.json();
      setIsAuthenticated(true);
      router.push('/dashboard'); 
      console.log(data.token);
      return data.token;
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return { login, isAuthenticated };
};

export default useLoginAuth;