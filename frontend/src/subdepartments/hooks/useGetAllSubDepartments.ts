import { useState, useEffect } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";

export const useGetAllSubSubdepartment = () => {
  const [subdepartmentList, setSubDepartmentList] = useState<SubDepartment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSubdepartments();
  }, []);

  const fetchSubdepartments = async (): Promise<SubDepartment[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get("/v1/subdepartment/all", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setSubDepartmentList(res.data ?? []);
      return res.data ?? [];
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ??
        error.message ??
        "Unknown error occurred";
      console.error("Error fetching subdepartment:", errorMessage, error);
      setError(errorMessage);
      setSubDepartmentList([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchSubdepartments,
    subdepartmentList,
    loading,
    error,
  };
};
