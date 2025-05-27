import axiosInstance from '@/utils/axiosInstance';
import { Appointment } from '@/domain/entities/Appointments';
import Swal from 'sweetalert2';

export const useAddAppointment = () => {
  const addAppointment = async (appointment: Appointment, files?: File[]) => {
    try {
      if (files && files.length > 0) {
        console.log('Creating appointment with files:', files.length);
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
        
        console.log('Files to upload:', files.length);
        
        // Add each file to the FormData
        for (let i = 0; i < files.length; i++) {
          if (files[i] && files[i] instanceof File) {
            console.log(`Adding file ${i+1}/${files.length}: ${files[i].name} (${files[i].size} bytes)`);
            formData.append('files', files[i]);
          } else {
            console.warn(`Skipping invalid file at index ${i}:`, files[i]);
          }
        }
        
        // Debug FormData contents
        for (const pair of formData.entries()) {
          console.log(`FormData contains: ${pair[0]}, ${pair[1] instanceof File ? `File: ${(pair[1] as File).name}` : pair[1]}`);
        }
        
        try {
          console.log('Sending appointment request with files...');
          console.log('API URL:', process.env.NEXT_PUBLIC_API_BASE_URL);
          
          const res = await axiosInstance.post('/v1/appointments/create', formData, {
            headers: {
              // No especificar 'Content-Type' - axios lo establecerá automáticamente con el boundary correcto
              'Accept': 'application/json'
            },
            timeout: 60000, // Aumentar timeout para archivos grandes
            onUploadProgress: (progressEvent) => {
              if (progressEvent.total) {
                const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                console.log(`Upload progress: ${percentCompleted}%`);
              } else {
                console.log(`Upload progress: ${progressEvent.loaded} bytes uploaded`);
              }
            }
          });
          
          console.log('Response from server:', res.data);
          
          if (res.data.attachmentUrl) {
            console.log('Main attachment URL saved:', res.data.attachmentUrl);
          } else {
            console.warn('No main attachment URL in response');
          }
          
          if (res.data.additionalAttachments && res.data.additionalAttachments.length > 0) {
            console.log('Additional attachments saved:', res.data.additionalAttachments.length);
          }
          
          Swal.fire({
            title: "Success",
            text: "Appointment with files created successfully",
            icon: "success",
            timer: 2000,
            timerProgressBar: true
          });
          return res.data;
        } catch (uploadError: any) {
          console.error('Error in file upload request:', uploadError);
          
          let errorMessage = "Failed to upload files. Please try again.";
          
          if (uploadError.response) {
            console.error('Server response error:', uploadError.response.data);
            errorMessage = uploadError.response.data.message || errorMessage;
          }
          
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
