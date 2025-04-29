import axiosInstance from '@/utils/axiosInstance';
import { Room } from '@/domain/entities/RoomEntity';

export const useUpdateRoom = () => {
  const updateRoom = async (room: Room) => {
    try {
      const roomData = {
        name: room.name,
        address: room.address,
        location: room.location,
      };

      const res = await axiosInstance.put(`/v1/rooms/update/${room.id}`, roomData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      return res.data;
    } catch (error: any) {
      if (error.response) {
        console.error("Error updating department:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    updateRoom,
  };
};
