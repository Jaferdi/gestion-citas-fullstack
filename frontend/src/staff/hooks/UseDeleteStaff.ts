import axiosInstance from '@/utils/axiosInstance';

export const useDeleteStaff = () => {
  const deleteStaff = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/staff/delete/${id}`);
      return res.data;
    } catch (error: any) {
      console.error("Error deleting staff:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    deleteStaff,
  };
};
