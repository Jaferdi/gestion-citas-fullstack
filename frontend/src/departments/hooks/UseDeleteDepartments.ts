import axiosInstance from '@/utils/axiosInstance';

export const useDeleteDepartment = () => {
  const deleteDepartment = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/department/delete/${id}`);
      return res.data;
    } catch (error: any) {
      console.error("Error deleting department:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    deleteDepartment,
  };
};
