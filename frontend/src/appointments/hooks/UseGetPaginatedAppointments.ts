import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { Appointment } from '@/domain/entities/Appointments';

export const useGetPaginatedAppointments = () => {
  const [appointmentList, setAppointmentList] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    fetchAppointments(1);
  }, []);

  const fetchAppointments = async (page: number = 1, limit: number = 10): Promise<Appointment[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/v1/appointments/paginated', {
        params: { page, limit }
      });
      setAppointmentList(res.data.data);
      setTotal(res.data.total);
    
      return res.data.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message ??
        error.message ??
        'Unknown error occurred';
      console.error("Error fetching appointments:", errorMessage, error);
      setError(errorMessage);
      setAppointmentList([]);
      setTotal(0);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchAppointments,
    appointmentList,
    loading,
    total,
    error
  };
};