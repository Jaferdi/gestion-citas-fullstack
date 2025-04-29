import axiosInstance from '@/utils/axiosInstance';
import { RoomEntity } from '@/domain/entities/RoomEntity';

export const useAddSubDepartment = () => {
  const addSubDepartment = async (room: RoomEntity) => {
    try {
      const roomData = {
        name: room.name,
        address: room.address,
        location: room.location,
      };

      const res = await axiosInstance.post('/v1/rooms', roomData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      return res.data;
    } catch (error: any) {
      if (error.response) {
        console.error("Error adding department:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    addSubDepartment,
  };
};
