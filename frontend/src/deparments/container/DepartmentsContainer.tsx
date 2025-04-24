import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useGetDepartment } from "../hooks/UseGetDepartments";
import { useDeleteDepartment } from "../hooks/UseDeleteDepartments";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import Swal from "sweetalert2";

interface Department {
  id: string;
  name: string;
  description: string;
  phoneNumber: string;
  code: string;
}

export default function DepartmentsContainer() {
  const { fetchDepartments, addDepartment } = useGetDepartment(); // Add addDepartment hook for creating new department
  const { deleteDepartment } = useDeleteDepartment();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [filteredDepartments, setFilteredDepartments] = useState<Department[]>(
    []
  );
  const [visible, setVisible] = useState(false);
  const [newDepartment, setNewDepartment] = useState<Department>({
    id: "",
    name: "",
    description: "",
    phoneNumber: "",
    code: "",
  });

  // Load departments initially
  const loadDepartments = async () => {
    try {
      const data = await fetchDepartments();
      setDepartments(data);
      setFilteredDepartments(data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  // Handle delete department
  const handleDelete = async (id: string) => {
    try {
      await deleteDepartment(id);
      setDepartments((prevDepartments) =>
        prevDepartments.filter((dept) => dept.id !== id)
      );
      setFilteredDepartments((prevFiltered) =>
        prevFiltered.filter((dept) => dept.id !== id)
      );
      Swal.fire("Deleted!", "The department has been deleted.", "success");
    } catch (error) {
      console.error("Error deleting department:", error);
      Swal.fire(
        "Error",
        "There was an issue deleting the department.",
        "error"
      );
    }
  };

  // Confirm delete action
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
      }
    });
  };

  // Handle search query
  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      setFilteredDepartments(departments);
    } else {
      const filtered = departments.filter(
        (dept) =>
          dept.name.toLowerCase().includes(query.toLowerCase()) ||
          dept.description.toLowerCase().includes(query.toLowerCase()) ||
          dept.code.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredDepartments(filtered);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewDepartment((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddDepartment = async () => {
    try {
      await addDepartment(newDepartment);
      setDepartments((prevDepartments) => [...prevDepartments, newDepartment]);
      setFilteredDepartments((prevFiltered) => [
        ...prevFiltered,
        newDepartment,
      ]);
      setNewDepartment({
        id: "",
        name: "",
        description: "",
        phoneNumber: "",
        code: "",
      }); 
      setVisible(false); // Close the dialog
      Swal.fire("Success!", "New department added.", "success");
    } catch (error) {
      console.error("Error adding department:", error);
      Swal.fire("Error", "There was an issue adding the department.", "error");
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-4 r align">
        <CustomButton
          label="Add Department"
          icon="pi pi-plus"
          onClick={() => setVisible(true)}
          className="p-button-success"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="flex flex-column gap-2 bg-amber-700 p-4 rounded-md">
            <h3>Add New Department</h3>
            <InputText
              id="name"
              placeholder="Department Name"
              className="w-full"
              value={newDepartment.name}
              onChange={handleChange}
            />
            <InputText
              id="description"
              placeholder="Description"
              className="w-full"
              value={newDepartment.description}
              onChange={handleChange}
            />
            <InputText
              id="phoneNumber"
              placeholder="Phone Number"
              className="w-full"
              value={newDepartment.phoneNumber}
              onChange={handleChange}
            />
            <div className="flex justify-content-end mt-4">
              <CustomButton
                label="Save"
                icon="pi pi-check"
                onClick={handleAddDepartment}
                className="p-button-success mr-2"
              />
              <CustomButton
                label="Cancel"
                icon="pi pi-times"
                onClick={() => setVisible(false)}
                className="p-button-secondary"
              />
            </div>
          </div>
        </Dialog>

        <SearchComponent onSearch={handleSearch} />
      </div>
      <div className="card">
        <DataTable value={filteredDepartments} paginator rows={10}>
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
    </div>
  );
}
