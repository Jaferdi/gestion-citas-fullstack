import { useState, useEffect } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Office } from "@/domain/entities/OfficesEntity";
export const useGetAllOffices = () => {
  const [officesList, setOfficesList] = useState<Office[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOffices();
  }, []);

  const fetchOffices = async (): Promise<Office[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get("/v1/offices", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setOfficesList(res.data ?? []);
      return res.data ?? [];
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ??
        error.message ??
        "Unknown error occurred";
      console.error("Error fetching offices:", errorMessage, error);
      setError(errorMessage);
      setOfficesList([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchOffices,
    officesList,
    loading,
    error,
  };
};