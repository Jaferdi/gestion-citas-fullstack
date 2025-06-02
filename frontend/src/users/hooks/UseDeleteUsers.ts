import axiosInstance from '@/utils/axiosInstance';

export const useDeleteUsers = () => {
  const deleteUsers= async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/users/delete/${id}`);
      return res.data;
    } catch (error: any) {
      console.error("Error deleting location:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    deleteUsers,
  };
};
