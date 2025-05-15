import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { Office } from '@/domain/entities/OfficesEntity';

export const useGetOffices = () => {
  const [offices, setOffices] = useState<Office[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    fetchOffices(1);
  }, []);

  const fetchOffices = async (page: number = 1, limit: number = 20): Promise<Office[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/v1/offices/paginated', {
        params: { page, limit }
      });
      setOffices(res.data.data);
      setTotal(res.data.total);
      
      return res.data.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message ?? 
                          error.message ?? 
                          'Unknown error occurred';
      console.error("Error fetching office:", errorMessage, error);
      setError(errorMessage);
      setOffices([]);
      setTotal(0);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchOffices,
    offices,
    loading,
    error,
    total
  };
};
