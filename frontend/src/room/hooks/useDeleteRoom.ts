import axiosInstance from '@/utils/axiosInstance';
import { useErrorHandler } from '@/shared/hooks/useErrorHandler';

export const useDeleteRoom = () => {
  const { handleError } = useErrorHandler();
  
  const deleteRoom = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/rooms/delete/${id}`);
      return res.data;
    } catch (error: unknown) {
      handleError(error, 'deleting room');
      throw error;
    }
  };

  return {
    deleteRoom,
  };
};
