import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useGetDepartment } from "../hooks/UseGetDepartments";
import { useDeleteDepartment } from "../hooks/UseDeleteDepartments";
import CustomButton from "@/shared/components/Button/Button";
import Swal from "sweetalert2"; 

interface Department {
  id: string;
  name: string;
  description: string;
  phoneNumber: string;
  code: string;
}

export default function DepartmentsContainer() {
  const { fetchDepartments } = useGetDepartment();
  const { deleteDepartment } = useDeleteDepartment();
  const [departments, setDepartments] = useState<Department[]>([]);

  const loadDepartments = async () => {
    try {
      const data = await fetchDepartments();
      setDepartments(data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteDepartment(id);
      loadDepartments(); 
    } catch (error) {
      console.error("Error deleting department:", error);
    }
  };

  const confirmDelete = (id: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        handleDelete(id); 
        Swal.fire("Deleted!", "The department has been deleted.", "success");
      }
    });
  };

  return (
    <div className="card">
      <DataTable value={departments} paginator rows={10}>
        <Column field="id" header="ID" sortable></Column>
        <Column field="name" header="Name" sortable></Column>
        <Column field="description" header="Description" sortable></Column>
        <Column field="phoneNumber" header="Phone Number" sortable></Column>
        <Column field="code" header="Code" sortable></Column>
        <Column
          field="actions"
          header="Actions"
          body={(rowData) => (
            <CustomButton
              icon="pi pi-trash"
              onClick={() => confirmDelete(rowData.id)} 
            />
          )}
        />
      </DataTable>
    </div>
  );
}
