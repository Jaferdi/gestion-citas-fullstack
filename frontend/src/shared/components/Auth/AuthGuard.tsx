// src/components/AuthGuard.tsx
"use client";

import { useAuth } from '@/store/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const { token } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.push('/login');
    }
  }, [token]);

  if (!token) return null; 

  return <>{children}</>;
};

export default AuthGuard;
