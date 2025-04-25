import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { SubDepartment } from '@/domain/entities/SubdepartmentEntity';

export const useGetSubDepartment = () => {
  const [subDepartmentList, setSubDepartmentList] = useState<SubDepartment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSubDepartments()
      .then((data) => {
        setSubDepartmentList(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching subdepartments:", error);
        setError("Failed to fetch subdepartments");
        setLoading(false);
      });
  }, []);

  const fetchSubDepartments = async (): Promise<SubDepartment[]> => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/v1/subdepartment');
      return res.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Unknown error occurred';
      console.error("Error fetching subdepartments:", errorMessage, error);
      setError(errorMessage);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchSubDepartments,
    subDepartmentList,
    loading,
    error
  };
};
