import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useAuthStore } from '@/store/useAuth';

const useLoginAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();
  const { setAccessToken } = useAuthStore();

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/auth/login`,
        { email, password },
        {
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true, 
        }
      );

      const data = response.data;

      if (data?.success && data?.token?.accessToken) {
        setIsAuthenticated(true);
        setAccessToken(data.token.accessToken);
        router.push('/departments');
        return data.token.accessToken;
      } else {
        throw new Error('Invalid login response');
      }
    } catch (error: any) {
      console.error('Login failed:', error);
      throw new Error('Login failed');
    }
  };

  return { login, isAuthenticated };
};


export default useLoginAuth;
