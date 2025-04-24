import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';

export const useGetDepartment = () => {
  const [departmentList, setDepartmentList] = useState<[]>([]);

  useEffect(() => {
    fetchDepartments()
      .then((data) => {
        setDepartmentList(data);
      })
      .catch((error) => {
        console.error("Error fetching departments:", error);
      });
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await axiosInstance.get('/v1/department');
      return res.data;
    } catch (error: any) {
      console.error("Error fetching departments:", error.response?.data ?? error.message);
      return [];
    }
  };

  return {
    fetchDepartments,
    departmentList,
  };
};
