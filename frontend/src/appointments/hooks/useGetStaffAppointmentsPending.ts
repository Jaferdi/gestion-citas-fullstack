import { useState, useEffect, useCallback } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Appointment } from "@/domain/entities/Appointments";
import { getUserDataFromToken } from "@/utils/getUserDataFromToken";

export const useGetStaffAppointmentsPending = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [staffId, setStaffId] = useState<number | null>(null);
  console.log("useGetStaffAppointmentsPending", appointments, loading, error);
  useEffect(() => {
    try {
      setLoading(true);
      const userData = getUserDataFromToken();
      console.log("userData", userData);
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

  console.log("staffId", staffId);
  const fetchAppointments = useCallback(async () => {
    if (!staffId) return;

    try {
      setLoading(true);
      setError(null);
      const response = await axiosInstance.get(
        `/v1/appointments/staff/${staffId}/pending`,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("response", response);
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
