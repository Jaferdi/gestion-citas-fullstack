import { useState } from 'react';
import axiosInstance from '@/utils/axiosInstance';

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface StaffWithAvailability {
  id: number;
  name: string;
  position?: string;
  email?: string;
  photo?: string;
  availableSlots: TimeSlot[];
}

export const useAvailableStaffTimeSlots = () => {
  const [staffAvailability, setStaffAvailability] = useState<StaffWithAvailability[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAvailableStaff = async (date: Date, roomId: number) => {
    try {
      setLoading(true);
      setError(null);
      
      const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      
      const response = await axiosInstance.get('/v1/appointments/available-staff', {
        params: { date: formattedDate, roomId }
      });
      
      if (response.data.success) {
        // La respuesta contiene un array de staff con su disponibilidad
        setStaffAvailability(response.data.data);
        return response.data.data;
      } else {
        throw new Error(response.data.message || 'Error obteniendo disponibilidad');
      }
    } catch (error: any) {
      console.error('Error fetching staff availability:', error);
      setError(error.response?.data?.message || 'Error al obtener la disponibilidad');
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    staffAvailability,
    loading,
    error,
    fetchAvailableStaff
  };
};