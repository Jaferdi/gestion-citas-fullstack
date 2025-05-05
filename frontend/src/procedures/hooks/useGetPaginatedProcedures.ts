import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { ProceduresEntity } from '@/domain/entities/ProceduresEntity';

export const useGetPaginatedProcedure = () => {
  const [procedureList, setProcedureList] = useState<ProceduresEntity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    fetchProcedures(1);
  }, []);

  const fetchProcedures = async (page: number = 1, limit: number = 10): Promise<ProceduresEntity[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/v1/procedures', {
        params: { page, limit }
      });
      setProcedureList(res.data.data);
      setTotal(res.data.total);
    
      return res.data.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message ??
        error.message ??
        'Unknown error occurred';
      console.error("Error fetching procedures:", errorMessage, error);
      setError(errorMessage);
      setProcedureList([]);
      setTotal(0);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchProcedures,
    procedureList,
    loading,
    total,
    error,
  };
};