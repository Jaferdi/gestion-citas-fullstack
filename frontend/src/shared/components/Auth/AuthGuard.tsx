"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuth';
const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const [isClient, setIsClient] = useState(false);
  const { accessToken } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
    
    if (!accessToken) {
      router.push('/login');
    }
  }, [accessToken, router]);
  return (
    <div className="auth-guard">
      {isClient ? children : <div className="flex">Loading...</div>}
    </div>
  );
};

export default AuthGuard;
