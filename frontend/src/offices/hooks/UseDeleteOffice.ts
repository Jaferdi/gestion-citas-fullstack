import axiosInstance from '@/utils/axiosInstance';

export const useDeleteOffice = () => {
  const deleteOffice = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/offices/delete/${id}`);
      return res.data;
    } catch (error: any) {
      console.error("Error deleting office:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    deleteOffice,
  };
};
