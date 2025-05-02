// RoleGuard.tsx
'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuth';

interface RoleGuardProps {
  allowedRoles: string;
  children: React.ReactNode;
}

export default function RoleGuard({ allowedRoles, children }: RoleGuardProps) {
  const router = useRouter();
  const { getUserRole, autoRefreshToken, isAuthenticated } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [accessGranted, setAccessGranted] = useState(false);

  const hasAccess = useCallback(async (): Promise<boolean> => {
    const validToken = await autoRefreshToken();
    const role = getUserRole();
    return validToken && isAuthenticated() && !!role && allowedRoles.includes(role);
  }, [allowedRoles, autoRefreshToken, getUserRole, isAuthenticated]);

  useEffect(() => {
    const checkAccess = async () => {
      const access = await hasAccess();
      setAccessGranted(access);
      setLoading(false);

      if (!access) {
        router.push('/login');
      }
    };

    checkAccess();
  }, [hasAccess, router, getUserRole]);

  useEffect(() => {
    if (!loading && !accessGranted) {
      router.push('/login');

    }
  }, [loading, accessGranted, router]);

  if (loading) return <p>Verificando permisos...</p>;

  if (!accessGranted) return null; 

  return <>{children}</>;
}
