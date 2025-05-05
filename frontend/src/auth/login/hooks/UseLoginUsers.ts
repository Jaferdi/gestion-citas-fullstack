import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useAuthStore } from '@/store/useAuth';

interface LoginResponse {
  token: {
    accessToken: string;
    refreshToken?: string;
  };
}

const useLoginAuthUsers = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const { setAccessToken } = useAuthStore();

  const login = async (dni: string, password: string): Promise<LoginResponse> => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user-auth/login`,
        { dni, password },
        {
          headers: { 'Content-Type': 'application/json' },
        }
      );

      const data = response.data;
      console.log('Login response:', data);

      if (data?.accessToken) {
        setIsAuthenticated(true);
        setAccessToken(data.accessToken);
        router.push('/users/dashboard');
        return {
          token: {
            accessToken: data.accessToken,
            refreshToken: data.refreshToken 
          }
        };
      } else {
        throw new Error('Invalid login response');
      }
    } catch (error: any) {
      console.error('Login failed:', error);
      const errorMessage = error?.response?.data?.message || 
                          (error?.response?.status === 404 ? 'API endpoint not found' : 'Login failed');
      throw new Error(errorMessage);
    }
  };

  return { login, isAuthenticated };
};

export default useLoginAuthUsers;
