"use client";
import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useGetDepartment } from "../hooks/UseGetDepartments";
import { useDeleteDepartment } from "../hooks/UseDeleteDepartments";
import { useAddDepartment } from "../hooks/UseAddDepartment";
import { useUpdateDepartment } from "../hooks/UseUpdateDepartment";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Department } from "@/domain/entities/DepartmentEntity";
import Card from "@/shared/components/Card/Card";
import Swal from "sweetalert2";
import { ProgressSpinner } from "primereact/progressspinner";
export default function DepartmentsContainer() {
  const {
    fetchDepartments,
    departmentList,
    error,
    loading: fetchLoading,
    total,
  } = useGetDepartment();
  const { deleteDepartment } = useDeleteDepartment();
  const { addDepartment } = useAddDepartment();
  const { updateDepartment } = useUpdateDepartment();
 console.log("Department List:", departmentList);
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
  } = useEntityActions<Department>(
    addDepartment,
    deleteDepartment,
    updateDepartment,
    { id: "", name: "", description: "", phoneNumber: "", code: "" },
    async () => {
      await loadDepartments();
      setVisible(false);
    },
    async () => {
      setVisible(false);
      setIsEditing(false);
      setNewEntity({
        id: "",
        name: "",
        description: "",
        phoneNumber: "",
        code: "",
      });
    }
  );

  const [filteredDepartments, setFilteredDepartments] = useState<Department[]>(
    []
  );
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
 console.log("DepartmentsContainer rendered");
  console.log("Filtered Departments:", filteredDepartments);
  console.log("Department List:", departmentList);
  console.log("Current Page:", currentPage);
  const loadDepartments = async (pageToLoad: number = 1) => {
    try {
      await fetchDepartments(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  useEffect(() => {
    loadDepartments(1);
  }, []);

  useEffect(() => {
    setFilteredDepartments(departmentList);
  }, [departmentList]);

  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      setFilteredDepartments(departmentList);
    } else {
      const filtered = departmentList.filter(
        (dept) =>
          dept.name?.toLowerCase().includes(query.toLowerCase()) ||
          dept.description?.toLowerCase().includes(query.toLowerCase()) ||
          dept.code?.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredDepartments(filtered);
    }
  };

  const confirmDelete = (id: string) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this action",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await handleDelete(id);
        await loadDepartments(currentPage);
        setFilteredDepartments((prev) => prev.filter((d) => d.id !== id));
        Swal.fire("Deleted!", "The department has been deleted.", "success");
        
      }
    });
  };

  const handleEdit = (department: Department) => {
    setVisible(true);
    setIsEditing(true);
    Object.assign(newEntity, department);
  };

  const handleCancelAction = () => {
    handleCancel();
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add Department"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit Department" : "Add New Department"}
              className="p-6 shadow-lg"
            >
              <div className="space-y-4">
                <div>
                  <InputText
                    id="name"
                    placeholder="Department Name"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <InputText
                    id="description"
                    placeholder="Description"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.description}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <InputText
                    id="phoneNumber"
                    placeholder="Phone Number"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.phoneNumber}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6">
                <CustomButton
                  label={isEditing ? "Update" : "Save"}
                  icon="pi pi-check"
                  onClick={isEditing ? handleUpdate : handleSave}
                  className="p-button-success w-full sm:w-auto py-2 px-6 rounded-md shadow-lg transition-all focus:outline-none"
                />
                <CustomButton
                  label="Cancel"
                  icon="pi pi-times"
                  onClick={handleCancelAction}
                  className="p-button-secondary w-full sm:w-auto py-2 px-6 rounded-md shadow-lg text-gray-700 transition-all hover:bg-gray-300 focus:outline-none"
                />
              </div>
            </Card>
          </div>
        </Dialog>

        <SearchComponent onSearch={handleSearch} />
      </div>
      <div className="card">
        {fetchLoading ? (
          <div className="flex justify-center items-center">
            <ProgressSpinner
              style={{ width: "50px", height: "50px" }}
              strokeWidth="8"
              fill="var(--surface-ground)"
              animationDuration=".5s"
            />
          </div>
        ) : (
          <>
            <DataTable
              value={filteredDepartments}
              paginator
              rows={10}
              paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
              lazy
              totalRecords={total}
              first={(currentPage - 1) * 10}
              onPage={(e) => {
                console.log("Page event:", e);
                const newPage = Math.floor(e.first / e.rows) + 1;
                console.log("Navigating to page:", newPage);
                loadDepartments(newPage);
              }}
            >
              <Column field="id" header="ID" sortable></Column>
              <Column field="name" header="Name" sortable></Column>
              <Column
                field="description"
                header="Description"
                sortable
              ></Column>
              <Column
                field="phoneNumber"
                header="Phone Number"
                sortable
              ></Column>
              <Column field="code" header="Code" sortable></Column>
              <Column
                field="actions"
                header="Actions"
                body={(rowData) => (
                  <>
                    <CustomButton
                      icon="pi pi-pencil"
                      onClick={() => handleEdit(rowData)}
                    />
                    <CustomButton
                      icon="pi pi-trash"
                      onClick={() => confirmDelete(rowData.id)}
                    />
                  </>
                )}
              ></Column>
            </DataTable>
          </>
        )}
      </div>
    </div>
  
  );
}
