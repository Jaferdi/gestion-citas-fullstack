import axiosInstance from '@/utils/axiosInstance';
import { Appointment } from '@/domain/entities/Appointments';
import Swal from 'sweetalert2';

export const useAddAppointment = () => {
  const addAppointment = async (appointment: Appointment) => {
    try {
      const appointmentData = {
        description: appointment.description,
        date: appointment.date,
        code: appointment.code,
        isCita: appointment.isCita,
        user: appointment.user,
        procedure: appointment.procedure,
        department: appointment.department,
        subdepartment: appointment.subdepartment,
        room: appointment.room,
        staff: appointment.staff,
      };

      const res = await axiosInstance.post('/v1/appointments/create', appointmentData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      Swal.fire("Success", "Appointment created successfully", "success");

      return res.data;
    } catch (error: any) {
      if (error.response) {
        Swal.fire("Error", "Failed to create appointment", "error");
        console.error("Error adding appointment:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    addAppointment,
  };
};