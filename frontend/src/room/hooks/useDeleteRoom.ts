import axiosInstance from '@/utils/axiosInstance';

export const useDeleteRoom = () => {
  const deleteRoom = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/rooms/delete/${id}`);
      return res.data;
    } catch (error: any) {
      console.error("Error deleting room:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    deleteRoom,
  };
};
