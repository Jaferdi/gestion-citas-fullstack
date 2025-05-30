import { useState, useEffect } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Location } from "@/domain/entities/LocationEntity";

export const useGetLocationsById = (departmentId: number | string) => {
const [locationsList, setLocationsList] = useState<Location[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations= async (): Promise<Location[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get(`/v1/department/locations/${departmentId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
       if (res.data && res.data.locations && Array.isArray(res.data.locations)) {
        return res.data.locations.map((location: Location) => ({
          id: location.id,
          name: location.name,
          postalCode: location.postalCode,
          autonomous_community: location.autonomous_community,
          offices: location.offices ?? []
        }));
      }

      setLocationsList(res.data ?? []);
      return res.data ?? [];
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ??
        error.message ??
        "Unknown error occurred";
      console.error("Error fetching departments:", errorMessage, error);
      setError(errorMessage);
      setLocationsList([]);
      return [];
    } finally {
      setLoading(false);
    }
  };
  
    useEffect(() => {
    fetchLocations();
  }, [departmentId]);

  return {
    fetchLocations,
    locationsList,
    loading,
    error,
  };
};
