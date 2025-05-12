import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Appointment } from "@/domain/entities/Appointments";

export const useGetAppointmentsByUserId = (userId: number | string) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem("accessToken");

      if (!token) {
        throw new Error("Authentication token not found");
      }

      const response = await axios.get(`/api/v1/appointments/user/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setAppointments(response.data);
    } catch (err: any) {
      console.error("Error fetching appointments:", err);
      setError(
        err.response?.data?.message ?? err.message ?? "Failed to fetch appointments"
      );
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    if (userId) {
      fetchAppointments();
    }
  }, [userId, fetchAppointments]);

  return {
    appointments,
    loading,
    error,
  };
};
