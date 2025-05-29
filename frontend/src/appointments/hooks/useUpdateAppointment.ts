import axiosInstance from "@/utils/axiosInstance";
import { Appointment } from "@/domain/entities/Appointments";
import Swal from "sweetalert2";

export const useUpdateAppointment = () => {
  const updateAppointment = async (
    appointment: Appointment,
    files?: File[]
  ) => {
    try {
      if (files && files.length > 0) {
        const formData = new FormData();

        if (appointment.description)
          formData.append("description", appointment.description);
        if (appointment.date) {
          const dateValue =
            appointment.date instanceof Date
              ? appointment.date.toISOString()
              : appointment.date;
          formData.append("date", dateValue);
        }
        if (appointment.code) formData.append("code", appointment.code);
        if (appointment.isCita !== undefined)
          formData.append("isCita", appointment.isCita.toString());
        if (appointment.user) {
          formData.append(
            "user",
            typeof appointment.user === "number"
              ? appointment.user.toString()
              : appointment.user.id.toString()
          );
        }

        if (appointment.staff)
          formData.append("staff", appointment.staff.toString());
        if (appointment.status) formData.append("status", appointment.status);
        if (appointment.procedure)
          formData.append("procedure", appointment.procedure.toString());
        if (appointment.department)
          formData.append("department", appointment.department.toString());
        if (appointment.subdepartment)
          formData.append(
            "subdepartment",
            appointment.subdepartment.toString()
          );
        if (appointment.room)
          formData.append("room", appointment.room.toString());

        for (let i = 0; i < files.length; i++) {
          if (files[i] && files[i] instanceof File) {
            formData.append("files", files[i]);
          } else {
            console.warn(`Skipping invalid file at index ${i}:`, files[i]);
          }
        }

        try {
          const res = await axiosInstance.put(
            `/v1/appointments/update/${appointment.id}`,
            formData,
            {
              headers: {
                Accept: "application/json",
              },
              timeout: 60000,
            }
          );

          Swal.fire({
            title: "Success",
            text: "Appointment updated with attachments successfully",
            icon: "success",
            timer: 2000,
            timerProgressBar: true,
          });
          return res.data;
        } catch (uploadError: any) {
          const errorMessage = "Failed to upload files. Please try again.";
          Swal.fire({
            title: "Error",
            text: errorMessage,
            icon: "error",
          });

          throw uploadError;
        }
      } else {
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

        const res = await axiosInstance.put(
          `/v1/appointments/update/${appointment.id}`,
          appointmentData,
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        Swal.fire({
          title: "Success",
          text: "Appointment updated successfully",
          icon: "success",
          timer: 2000,
          timerProgressBar: true,
        });
        return res.data;
      }
    } catch (error: any) {
      if (error.response) {
        Swal.fire("Error", "Failed to update appointment", "error");
        console.error(
          "Error updating appointment:",
          error.response.status,
          error.response.data
        );
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    updateAppointment,
  };
};
