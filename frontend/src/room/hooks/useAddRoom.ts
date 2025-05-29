import axiosInstance from '@/utils/axiosInstance';
import { Room } from '@/domain/entities/RoomEntity';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';

export const useAddRoom = () => {
  const { handleError } = useErrorHandler();
  
  const addRoom = async (room: Room) => {
    try {
      const roomData = {
        name: room.name,
        address: room.address,
        office: room.office,
      };

      const res = await axiosInstance.post('/v1/rooms', roomData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      return res.data;
    } catch (error: unknown) {
      handleError(error, 'adding room');
      throw error;
    }
  };

  return {
    addRoom,
  };
};
