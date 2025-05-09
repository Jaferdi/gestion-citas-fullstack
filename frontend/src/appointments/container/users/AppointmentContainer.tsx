"use client";
import React, { useState, useEffect } from "react";
import SteppedAppointmentForm from "@/appointments/components/SteppedAppointmentForm";
import { useGetAllDepartments } from "@/deparments/hooks/useGetAllDepartments";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { ProgressSpinner } from "primereact/progressspinner";

export default function AppointmentsContainer() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [subDepartments, setSubDepartments] = useState<SubDepartment[]>([]);
  const [procedures, setProcedures] = useState([]);
  const [selectedProcedure, setSelectedProcedure] = useState(null);
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department | null>(null);
  const [selectedSubDepartment, setSelectedSubDepartment] =
    useState<SubDepartment | null>(null);
  const { fetchDepartments } = useGetAllDepartments();

  const getUserDataFromToken = () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("accessToken");

      if (!token) {
        throw new Error("No authentication token found");
      }
      const payload = token.split(".")[1];
      const decodedData = JSON.parse(atob(payload));
      setUserData(decodedData);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      console.error("Error extracting user data from token:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadDepartments = async () => {
    try {
      const departments = await fetchDepartments();
      console.log("Departments loaded:", departments);

      setDepartments(departments);
    } catch (error) {
      console.error("Error loading departments:", error);
    }
  };

  const handleDepartmentChange = (e: any) => {
    const dept = e.value;
    setSelectedDepartment(dept);
    if (dept && dept.subdepartments && dept.subdepartments.length > 0) {
      console.log("Setting subdepartments:", dept.subdepartments);
      setSubDepartments(dept.subdepartments);
    } else {
      setSubDepartments([]);
    }
    setSelectedSubDepartment(null);
  };
  const handleSubDepartmentChange = (e: any) => {
    const subDept = e.value;
    setSelectedSubDepartment(subDept);
    if (subDept && subDept.procedures && subDept.procedures.length > 0) {
      console.log("Setting procedures:", subDept.procedures);
      setProcedures(subDept.procedures);
    } else {
      setProcedures([]);
    }
    setSelectedProcedure(null);
  };

  const handleProcedureChange = (e: any) => {
    setSelectedProcedure(e.value);
  };

  useEffect(() => {
    getUserDataFromToken();
    loadDepartments();
  }, []);

  if (loading) {
    return (
      <ProgressSpinner
        style={{ width: "50px", height: "50px" }}
        strokeWidth="8"
        fill="var(--surface-ground)"
        animationDuration=".5s"
      />
    );
  }
  
  return (
    <div className="p-4">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">User Information</h2>
        <SteppedAppointmentForm
          users={userData}
          departments={departments}
          subdepartments={subDepartments}
          procedure={procedures}
          selectedDepartment={selectedDepartment}
          selectedSubDepartment={selectedSubDepartment}
          selectedProcedure={selectedProcedure}
          handleDepartmentChange={handleDepartmentChange}
          handleSubDepartmentChange={handleSubDepartmentChange}
          handleProcedureChange={handleProcedureChange}
          errors={{}}
        />
      </div>
    </div>
  );
}
