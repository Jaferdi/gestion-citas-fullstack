import axiosInstance from '@/utils/axiosInstance';

export const useDeleteLocation = () => {
  const deleteLocation = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/location/delete/${id}`);
      return res.data;
    } catch (error: any) {
      console.error("Error deleting location:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    deleteLocation,
  };
};
