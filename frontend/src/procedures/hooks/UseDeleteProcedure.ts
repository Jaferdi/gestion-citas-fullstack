import axiosInstance from '@/utils/axiosInstance';

export const useDeleteProcedure = () => {
  const deleteProcedure = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/procedures/delete/${id}`);
      return res.data;
    } catch (error: any) {
      console.error("Error deleting procedure:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    deleteProcedure,
  };
};
