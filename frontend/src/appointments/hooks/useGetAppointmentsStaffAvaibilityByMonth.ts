import { useState, useEffect, useCallback } from "react";
import axiosInstance from "@/utils/axiosInstance";

export const useGetAppointmentsStaffAvailabilityByMonth = (
  staffId: number,
  year: number,
  month: number
) => {
  const [availabilityData, setAvailabilityData] = useState<[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAvailability = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axiosInstance.get(
        `/v1/appointments/staff/${staffId}/availability/month`,
        {
          params: { year, month },
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        setAvailabilityData(response.data.data);
      } else {
        setError("Failed to fetch staff availability");
      }
    } catch (err: any) {
      console.error("Error fetching staff availability:", err);
      setError(
        err.response?.data?.message ??
          err.message ??
          "Failed to fetch staff availability"
      );
    } finally {
      setLoading(false);
    }
  }, [staffId, year, month]);

  useEffect(() => {
    fetchAvailability();
  }, [fetchAvailability]);

  const refreshAvailability = useCallback(() => {
    fetchAvailability();
  }, [fetchAvailability]);

  return {
    availabilityData,
    loading,
    error,
    refreshAvailability,
  };
};
