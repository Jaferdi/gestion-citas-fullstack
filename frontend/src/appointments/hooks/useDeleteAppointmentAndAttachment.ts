import axiosInstance from '@/utils/axiosInstance';
import Swal from 'sweetalert2';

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

 const deleteAttachment = async (filename: string, id: string): Promise<void> => {
  try {
     const res = await axiosInstance.delete(`/v1/appointments/${id}/attachments/${filename}`);
     if (res.data) {
      Swal.fire({
        title: "Success",
        text: "Attachment deleted successfully.",
        icon: "success",
      });
    }
    return res.data;
  } catch (error) {
    Swal.fire({
      title: "Error", 
      text: "Failed to delete attachment. Please try again.",
      icon: "error",
    });
    throw error;
  }
};

  return {
    deleteAppointment,
    deleteAttachment,
  };
};