import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { Staff } from '@/domain/entities/StaffEntity';

export const useGetStaff = () => {
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    fetchStaff(1);
  }, []);

  const fetchStaff = async (page: number = 1, limit: number = 10): Promise<Staff[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/v1/staff', {
        params: { page, limit },
      });
      setStaffList(res.data.data);
      setTotal(res.data.total);

      return res.data.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message ?? error.message ?? 'Unknown error occurred';
      console.error("Error fetching staff:", errorMessage, error);
      setError(errorMessage);
      setStaffList([]);
      setTotal(0);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchStaff,
    staffList,
    loading,
    total,
  };
};
