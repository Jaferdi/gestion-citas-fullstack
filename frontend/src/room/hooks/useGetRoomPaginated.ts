import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { Room } from '@/domain/entities/RoomEntity';

export const useGetRoomPaginated = () => {
  const [roomsList, setRoomsList] = useState<Room[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    fetchRooms(1);
  }, []);
  const fetchRooms = async (page: number = 1, limit: number = 10): Promise<Room[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/v1/rooms/paginated', {
        params: { page, limit }
      });
      setRoomsList(res.data.data);
      setTotal(res.data.total);
    
      return res.data.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message ??
        error.message ??
        'Unknown error occurred';
      console.error("Error fetching rooms:", errorMessage, error);
      setError(errorMessage);
      setRoomsList([]);
      setTotal(0);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchRooms,
    roomsList,
    loading,
    total,
  };
};
