import axiosInstance from '@/utils/axiosInstance';
import Swal from 'sweetalert2';


type AppointmentStatus = 'pending' | 'in_progress' | 'completed' | 'declined';

export const useChangeAppointmentStatus = () => {
  const changeAppointmentStatus = async (id: number, status: AppointmentStatus) => {
    try {
      const statusData = {
        status: status
      };

      const res = await axiosInstance.patch(`/v1/appointments/status/${id}`, statusData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      Swal.fire("Success", `Appointment status changed to ${status.replace('_', ' ')}`, "success");

      return res.data;
    } catch (error: any) {
      if (error.response) {
        Swal.fire("Error", "Failed to change appointment status", "error");
        console.error("Error changing appointment status:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    changeAppointmentStatus,
  };
};