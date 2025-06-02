import { useState, useEffect } from "react";
import axiosInstance from "@/utils/axiosInstance";
import { Department } from "@/domain/entities/DepartmentEntity";

export const useGetAllDepartments = () => {
  const [departmentList, setDepartmentList] = useState<Department[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments= async (): Promise<Department[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get("/v1/department/all", {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setDepartmentList(res.data ?? []);
      return res.data ?? [];
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message ??
        error.message ??
        "Unknown error occurred";
      console.error("Error fetching departments:", errorMessage, error);
      setError(errorMessage);
      setDepartmentList([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchDepartments,
    departmentList,
    loading,
    error,
  };
};
