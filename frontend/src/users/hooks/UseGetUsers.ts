import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { UsersEntity } from '@/domain/entities/UsersEntity';

export const useGetUsers = () => {
  const [users, setUsers] = useState<UsersEntity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalUsers, setTotalUsers] = useState<number>(0);

  useEffect(() => {
    fetchUsers(1);
  }, []);

  const fetchUsers = async (page: number = 1, limit: number = 10): Promise<UsersEntity[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/v1/users', {
        params: { page, limit }
      });
      setUsers(res.data.data);
      setTotalUsers(res.data.total);
      
      return res.data.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message ?? 
                          error.message ?? 
                          'Unknown error occurred';
      console.error("Error fetching users:", errorMessage, error);
      setError(errorMessage);
      setUsers([]);
      setTotalUsers(0);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchUsers,
    users,
    loading,
    error,
    totalUsers
  };
};
