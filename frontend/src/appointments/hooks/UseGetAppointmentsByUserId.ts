import { useState, useEffect, useCallback } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Appointment } from "@/domain/entities/Appointments";

export const useGetAppointmentsByUserId = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<number | null>(null);

  useEffect(() => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setError("No authentication token found");
        return;
      }
     

      const payload = token.split(".")[1];
      const decodedData = JSON.parse(atob(payload));
      const id = decodedData.id ?? decodedData.sub ?? null;
      if (id) {
        setUserId(Number(id));
      } else {
        setError("User ID not found in token");
      }
    } catch (err) {
      console.error("Error extracting user ID from token:", err);
      setError("Failed to extract user information");
    }
  }, []);

  const fetchAppointments = useCallback(async () => {
    if (!userId) return;

    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get(
        `/v1/appointments/user/${userId}`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Response data:", response.data);
      setAppointments(response.data);
    } catch (err: any) {
      console.error("Error fetching appointments:", err);
      setError(
        err.response?.data?.message ??
          err.message ??
          "Failed to fetch appointments"
      );
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const refreshAppointments = useCallback(() => {
    fetchAppointments();
  }, [fetchAppointments]);
  useEffect(() => {
    if (userId) {
      fetchAppointments();
    }
  }, [userId, fetchAppointments]);

  return {
    fetchAppointments,
    appointments,
    loading,
    error,
    userId,
    refreshAppointments,
  };
};
