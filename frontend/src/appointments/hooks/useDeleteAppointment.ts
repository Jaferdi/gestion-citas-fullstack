import axiosInstance from '@/utils/axiosInstance';

export const useDeleteAppointment = () => {
  const deleteAppointment = async (id: string) => {
    try {
      const res = await axiosInstance.delete(`/v1/appointments/delete/${id}`);
      return res.data;
    } catch (error: any) {
      console.error("Error deleting appointment:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    deleteAppointment,
  };
};