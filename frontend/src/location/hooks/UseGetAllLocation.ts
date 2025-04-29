import { useState, useEffect } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Location } from "@/domain/entities/LocationEntity";

export const useGetAllLocation = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchLocation();
  }, []);

  const fetchLocation = async (): Promise<Location[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get("/v1/location/all", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setLocations(res.data.data ?? []);
      return res.data.data ?? [];
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ??
        error.message ??
        "Unknown error occurred";
      console.error("Error fetching locations:", errorMessage, error);
      setError(errorMessage);
      setLocations([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchLocation,
    locations,
    loading,
    error,
  };
};
