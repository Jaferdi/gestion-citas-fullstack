import { useState } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { Staff } from '@/domain/entities/StaffEntity';

export const useAvailableStaff = () => {
  const [availableStaff, setAvailableStaff] = useState<Staff[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAvailableStaff = async (date: Date, timeSlot: string, roomId: number) => {
    try {
      setLoading(true);
      setError(null);
      const formattedDate = date.toISOString().split('T')[0];
      
      console.log("Fetching available staff with:", { date: formattedDate, timeSlot, roomId });
      
      const response = await axiosInstance.get('/v1/appointments/available-staff', { 
        params: { 
          date: formattedDate,
          timeSlot,
          roomId
        }
      });
      
      console.log("API Response:", response.data);
      
      if (response.data.success) {
        setAvailableStaff(response.data.data);
        return response.data.data;
      } else {
        setError('No se pudo obtener el personal disponible');
        return [];
      }
    } catch (error: any) {
      console.error("Error fetching available staff:", error);
      console.error("Response data:", error.response?.data);
      
      const errorMessage = error.response?.data?.message ?? 'Error al obtener el personal disponible';
      setError(errorMessage);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    availableStaff,
    loading,
    error,
    fetchAvailableStaff
  };
};