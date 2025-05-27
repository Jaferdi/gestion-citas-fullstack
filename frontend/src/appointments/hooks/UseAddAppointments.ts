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
          // Add each file to the FormData
        files.forEach(file => {
          formData.append('files', file);
        });
          console.log('Sending files:', files.map(f => f.name));
        
        try {
          const res = await axiosInstance.post('/v1/appointments/create', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
            timeout: 30000 // Increase timeout for file uploads
          });
          
          console.log('Response after uploading files:', res.data);
          
          if (res.data && res.data.attachmentUrl) {
            console.log('Main attachment URL:', res.data.attachmentUrl);
            console.log('Main attachment name:', res.data.attachmentName);
          }
          
          if (res.data && res.data.additionalAttachments) {
            console.log('Additional attachments:', res.data.additionalAttachments);
          }
          
          Swal.fire("Success", "Appointment with files created successfully", "success");
          return res.data;
        } catch (uploadError) {
          console.error('Error in file upload request:', uploadError);
          Swal.fire("Error", "Failed to upload files. Please try again with smaller files.", "error");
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
        
        Swal.fire("Success", "Appointment created successfully", "success");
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