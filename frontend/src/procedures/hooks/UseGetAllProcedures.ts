import { useState, useEffect } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { ProceduresEntity } from "@/domain/entities/ProceduresEntity";

export const useGetAllProcedures = () => {
  const [proceduresList, setProceduresList] = useState<ProceduresEntity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProcedures();
  }, []);

  const fetchProcedures = async (): Promise<ProceduresEntity[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get("/v1/procedures", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setProceduresList(res.data ?? []);
      return res.data ?? [];
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ??
        error.message ??
        "Unknown error occurred";
      console.error("Error fetching procedures:", errorMessage, error);
      setError(errorMessage);
      setProceduresList([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchProcedures,
    proceduresList,
    loading,
    error,
  };
};