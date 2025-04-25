import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { Department } from '@/domain/entities/DepartmentEntity';

export const useGetDepartment = () => {
  const [departmentList, setDepartmentList] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDepartments()
      .then((data) => {
        setDepartmentList(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching departments:", error);
        setError("Failed to fetch departments");
        setLoading(false);
      });
  }, []);

  const fetchDepartments = async (): Promise<Department[]> => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/v1/department');
      return res.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Unknown error occurred';
      console.error("Error fetching departments:", errorMessage, error);
      setError(errorMessage);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchDepartments,
    departmentList,
    loading,
    error
  };
};
