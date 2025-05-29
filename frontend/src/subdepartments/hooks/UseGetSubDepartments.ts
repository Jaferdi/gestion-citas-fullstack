import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { SubDepartment } from '@/domain/entities/SubdepartmentEntity';

export const useGetSubDepartment = () => {
  const [subDepartmentList, setSubDepartmentList] = useState<SubDepartment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    fetchSubDepartments(1);
  }, []);

  const fetchSubDepartments = async (page: number = 1, limit: number = 10): Promise<SubDepartment[]> => {    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/v1/subdepartment', {
        params: { page, limit }
      });
      setSubDepartmentList(res.data.data);
      setTotal(res.data.total);
    
      return res.data.data;
    } catch (error: unknown) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : typeof error === 'object' && error !== null && 'response' in error && error.response 
          ? (error.response as any)?.data?.message 
          : 'Unknown error occurred';
      console.error("Error fetching subdepartments:", errorMessage, error);
      setError(typeof errorMessage === 'string' ? errorMessage : 'Unknown error occurred');
      setSubDepartmentList([]);
      setTotal(0);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchSubDepartments,
    subDepartmentList,
    loading,
    total,
  };
};
