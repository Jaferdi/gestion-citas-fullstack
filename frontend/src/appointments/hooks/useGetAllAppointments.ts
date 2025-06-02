import { useState, useEffect } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Appointment } from "@/domain/entities/Appointments";

export const useGetAllAppointments = () => {
  const [appointmentList, setAppointmentList] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async (): Promise<Appointment[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get("/v1/appointments", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setAppointmentList(res.data ?? []);
      return res.data ?? [];
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ??
        error.message ??
        "Unknown error occurred";
      console.error("Error fetching appointments:", errorMessage, error);
      setError(errorMessage);
      setAppointmentList([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchAppointments,
    appointmentList,
    loading,
    error,
  };
};