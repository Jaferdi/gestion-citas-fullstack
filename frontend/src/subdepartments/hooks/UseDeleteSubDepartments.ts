import axiosInstance from '@/utils/axiosInstance';
import { formatApiError } from '@/domain/interfaces/ApiError';

export const useDeleteSubDepartment = () => {
  const deleteSubDepartment = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/subdepartment/delete/${id}`);
      return res.data;
    } catch (error: unknown) {
      const errorMessage = formatApiError(error);
      console.error("Error deleting subdepartment:", errorMessage);
      throw error;
    }
  };

  return {
    deleteSubDepartment,
  };
};
