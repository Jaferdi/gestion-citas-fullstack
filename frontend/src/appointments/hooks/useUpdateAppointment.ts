import axiosInstance from '@/utils/axiosInstance';
import { Appointment } from '@/domain/entities/Appointments';

export const useUpdateAppointment= () => {
  const updateSubDepartment = async (appointment: Appointment) => {
    try {
      const appointmentData = {
        description: appointment.description,
        date: appointment.date,
        code: appointment.code,
        isCita: appointment.isCita,
        user: appointment.user,
        staff: appointment.staff,
        status: appointment.status,
        procedure: appointment.procedure,
        department: appointment.department,
        subdepartment: appointment.subdepartment,
        room: appointment.room,
      };
      const res = await axiosInstance.put(`/v1/appointments/update/${appointment.id}`, appointmentData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      return res.data;
    } catch (error: any) {
      if (error.response) {
        console.error("Error updating department:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    updateSubDepartment,
  };
};
