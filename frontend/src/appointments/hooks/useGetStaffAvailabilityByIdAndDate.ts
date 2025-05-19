import { useState } from "react";
import { StaffMember } from "@/domain/entities/StaffAvaibiltyMember";
import axiosInstance from "@/utils/axiosInstance";

export const useGetStaffAvailabilityByIdAndDate = () => {
  const [staffData, setStaffData] = useState<StaffMember | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStaffAvailability = async (
    staffId: number,
    date: Date
  ): Promise<StaffMember | null> => {
    try {
      setLoading(true);
      setError(null);

      const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

      const response = await axiosInstance.get(
        `/v1/appointments/staff/${staffId}/availability`,
        {
          params: { date: formattedDate },
        }
      );

      if (response.data.success) {
        setStaffData(response.data.data);
        return response.data.data;
      } else {
        throw new Error(
          response.data.message || "Error getting staff availability"
        );
      }
    } catch (error: any) {
      console.error("Error fetching staff availability:", error);

      const errorMessage =
        error.response?.data?.message || "Could not load staff availability";
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    staffData,
    loading,
    error,
    fetchStaffAvailability,
  };
};
