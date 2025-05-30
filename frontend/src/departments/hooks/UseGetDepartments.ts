import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { Department } from '@/domain/entities/DepartmentEntity';

export const useGetDepartment = () => {
  const [departmentList, setDepartmentList] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    fetchDepartments(1);
  }, []);

  const fetchDepartments = async (page: number = 1, limit: number = 10): Promise<Department[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/v1/department', {
        params: { page, limit }
      });
      setDepartmentList(res.data.data);
      setTotal(res.data.total);
      
      return res.data.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message ?? 
                          error.message ?? 
                          'Unknown error occurred';
      console.error("Error fetching departments:", errorMessage, error);
      setError(errorMessage);
      setDepartmentList([]);
      setTotal(0);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchDepartments,
    departmentList,
    loading,
    error,
    total
  };
};
