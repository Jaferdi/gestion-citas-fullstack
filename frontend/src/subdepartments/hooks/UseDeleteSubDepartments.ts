import axiosInstance from '@/utils/axiosInstance';

export const useDeleteSubDepartment = () => {
  const deleteSubDepartment = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/subdepartment/delete/${id}`);
      return res.data;
    } catch (error: any) {
      console.error("Error deleting subdepartment:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    deleteSubDepartment,
  };
};
