import axiosInstance from '@/utils/axiosInstance';
import { Appointment } from '@/domain/entities/Appointments';
import Swal from 'sweetalert2';

export const useAddAppointment = () => {
  const addAppointment = async (appointment: Appointment, files?: File[]) => {
    try {
      if (files && files.length > 0) {
        const formData = new FormData();
        
        // Add all appointment data to the FormData
        formData.append('description', appointment.description);
        formData.append('date', appointment.date.toISOString());
        if (appointment.code) formData.append('code', appointment.code);
        formData.append('isCita', appointment.isCita.toString());
        formData.append('user', typeof appointment.user === 'number' 
          ? appointment.user.toString() 
          : appointment.user.id.toString());
        formData.append('procedure', appointment.procedure.toString());
        formData.append('department', appointment.department.toString());
        formData.append('subdepartment', appointment.subdepartment.toString());
        if (appointment.room) formData.append('room', appointment.room.toString());
        if (appointment.staff) formData.append('staff', appointment.staff.toString());
        for (let i = 0; i < files.length; i++) {
          if (files[i] && files[i] instanceof File) {
            formData.append('files', files[i]);
          } else {
            console.warn(`Skipping invalid file at index ${i}:`, files[i]);
          }
        }
        try {
          const res = await axiosInstance.post('/v1/appointments/create', formData, {
            headers: {
              'Accept': 'application/json'
            },
            timeout: 60000,
          });
          
          Swal.fire({
            title: "Success",
            text: "Appointment with files created successfully",
            icon: "success",
            timer: 2000,
            timerProgressBar: true
          });
          return res.data;
        } catch (uploadError: any) {
          let errorMessage = "Failed to upload files. Please try again.";
          Swal.fire({
            title: "Error",
            text: errorMessage,
            icon: "error"
          });
          
          throw uploadError;
        }
      } else {
        // If no files, send regular JSON data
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
        
        Swal.fire({
          title: "Success",
          text: "Appointment created successfully",
          icon: "success",
          timer: 2000,
          timerProgressBar: true
        });
        return res.data;
      }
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
