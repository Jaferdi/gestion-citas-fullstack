"use client";
import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useGetSubDepartment } from "../hooks/UseGetSubDepartments";
import { useDeleteSubDepartment } from "../hooks/UseDeleteSubDepartments";
import { useAddSubDepartment } from "../hooks/UseAddSubDepartment";
import { useUpdateSubDepartment } from "../hooks/UseUpdateDepartment";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { useGetDepartment } from "@/deparments/hooks/UseGetDepartments";
import Card from "@/shared/components/Card/Card";
import Swal from "sweetalert2";
import { ProgressSpinner } from "primereact/progressspinner";
import { Dropdown, DropdownChangeEvent } from "primereact/dropdown";

export default function SubDepartmentsContainer() {
  const {
    fetchSubDepartments,
    subDepartmentList,
    loading,
    total,
  } = useGetSubDepartment();
  const { deleteSubDepartment } = useDeleteSubDepartment();
  const { addSubDepartment } = useAddSubDepartment();
  const { updateSubDepartment } = useUpdateSubDepartment();
  const { fetchDepartments } = useGetDepartment();
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
  } = useEntityActions<SubDepartment>(
    addSubDepartment,
    deleteSubDepartment,
    updateSubDepartment,
    {
      id: "",
      name: "",
      description: "",
      phoneNumber: "",
      code: "",
      department: 0,
    },
    async () => {
      await loadSubDepartments();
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
        department: 0,
      });
    }
  );

  const [filteredSubDepartments, setFilteredSubDepartments] = useState<
    SubDepartment[]
  >([]);
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadSubDepartments = async (pageToLoad: number = 1) => {
    try {
      await fetchSubDepartments(pageToLoad, 10);
      setCurrentPage(pageToLoad);;
      
    } catch (error) {
      console.error("Error fetching subdepartments:", error);
    }
  };

  const loadDepartments = async () => {
    try {
      const data = await fetchDepartments();
      setDepartments(data);

      console.log("Departments loaded:", data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  useEffect(() => {
    loadSubDepartments(1);
    loadDepartments();
  }, []);

  useEffect(() => {
    setFilteredSubDepartments(subDepartmentList);
  }, [subDepartmentList]);

  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      setFilteredSubDepartments(subDepartmentList);
    } else {
      const filtered = subDepartmentList.filter(
        (subdept) =>
          subdept.name.toLowerCase().includes(query.toLowerCase()) ||
          subdept.description.toLowerCase().includes(query.toLowerCase()) ||
          subdept.code?.toLowerCase().includes(query.toLowerCase()) ||
          subdept.phoneNumber?.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredSubDepartments(filtered);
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
        await loadSubDepartments(currentPage);
        Swal.fire("Deleted!", "The subdepartment has been deleted.", "success");
      }
    });
  };
const handleEdit = (subdepartment: SubDepartment) => {
  // If it's an object, extract its id; if it's a string or number, convert it to number
  const departmentId =
    typeof subdepartment.department === "object" && subdepartment.department !== null
      ? Number((subdepartment.department as Department).id)
      : Number(subdepartment.department);
  setVisible(true);
  setIsEditing(true);
  setNewEntity({
    ...subdepartment,
    department: departmentId,
  });
};


  const handleCancelAction = (): void => {
    handleCancel();
  };

  const handleDepartmentChange = (e: DropdownChangeEvent) => {
    setNewEntity((prev) => ({
      ...prev,
      department: e.value,
    }));
    console.log("Selected department ID:", e.value);
  };

  const departmentOptionTemplate = (option: Department) => {
    return (
      <div className="flex align-items-center">
        <span>{option.name}</span>
      </div>
    );
  };
  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add SubDepartment"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity({
              id: "",
              name: "",
              description: "",
              phoneNumber: "",
              code: "",
              department: 0,
            });
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit SubDepartment" : "Add New SubDepartment"}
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

                <div>
                  <label
                    htmlFor="department"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Department
                  </label>
                  <Dropdown
                    id="department"
                    value={newEntity.department}
                    options={departments}
                    onChange={handleDepartmentChange}
                    optionLabel="name"
                    optionValue="id"
                    placeholder="Select a Department"
                    itemTemplate={departmentOptionTemplate}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6">
                <CustomButton
                  label={isEditing ? "Update" : "Save"}
                  icon="pi pi-check"
                  onClick={isEditing ? async () => { await handleUpdate(); setVisible(false); } : handleSave}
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
        {loading ? (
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
            <div className="mb-2">Debug Info: Total records: {total}, Current page: {currentPage}, Items shown: {filteredSubDepartments.length}</div>
            <DataTable
              value={filteredSubDepartments}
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
                loadSubDepartments(newPage);
              }}
            >
              <Column field="id" header="ID" sortable></Column>
              <Column field="name" header="Name" sortable></Column>
              <Column field="description" header="Description" sortable></Column>
              <Column field="phoneNumber" header="Phone Number" sortable></Column>
              <Column field="code" header="Code" sortable></Column>
              <Column
                field="department.name"
                header="Department"
                body={(rowData) => rowData.department?.name}
              />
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
