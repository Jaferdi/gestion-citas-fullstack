import { useState, useEffect, useCallback } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Appointment } from "@/domain/entities/Appointments";
import { getUserDataFromToken } from "@/utils/getUserDataFromToken";

export const useGetAppointmentsByUserId = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [staffId, setStaffId] = useState<number | null>(null);

  useEffect(() => {
    try {
      setLoading(true);
      const userData = getUserDataFromToken();
      if (!userData) {
        throw new Error("No user data found in token");
      }
      setStaffId(userData.id);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      console.error("Error loading user data:", err);
    } finally {
      setLoading(false);
    }
    fetchAppointments();
  }, []);

  const fetchAppointments = useCallback(async () => {
    if (!staffId) return;

    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get(
        `api/v1/appointments/staff/${staffId}/pending`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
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
  }, [staffId]);

  const refreshAppointments = useCallback(() => {
    fetchAppointments();
  }, [fetchAppointments]);
  useEffect(() => {
    if (staffId) {
      fetchAppointments();
    }
  }, [staffId, fetchAppointments]);

  return {
    fetchAppointments,
    appointments,
    loading,
    error,
    staffId,
    refreshAppointments,
  };
};
