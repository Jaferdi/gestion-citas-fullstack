"use client";
import React, { useState, useEffect } from "react";
import { useGetSubDepartment } from "../hooks/UseGetSubDepartments";
import { useDeleteSubDepartment } from "../hooks/UseDeleteSubDepartments";
import { useAddSubDepartment } from "../hooks/UseAddSubDepartment";
import { useUpdateSubDepartment } from "../hooks/UseUpdateDepartment";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { useGetDepartment } from "@/departments/hooks/UseGetDepartments";
import Card from "@/shared/components/Card/Card";
import GenericDataTable from "@/shared/components/DataTable/GenericDataTable";
import { DropdownChangeEvent } from "primereact/dropdown";
import { useSearch } from "@/shared/hooks/UseSearch";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import FormActions from "@/shared/components/FormActions/FormActions";
import SubDepartmentForm from "../components/SubdeparmentForm";
export default function SubDepartmentsContainer() {
  const { fetchSubDepartments, subDepartmentList, loading, total } =
    useGetSubDepartment();
  const { deleteSubDepartment } = useDeleteSubDepartment();
  const { addSubDepartment } = useAddSubDepartment();
  const { updateSubDepartment } = useUpdateSubDepartment();
  const { fetchDepartments } = useGetDepartment();
  const initialSubDepartment = {
    id: "",
    name: "",
    description: "",
    phoneNumber: "",
    code: "",
    department: 0,
  };

  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
    errors
  } = useEntityActions<SubDepartment>(
    addSubDepartment,
    deleteSubDepartment,
    updateSubDepartment,
    initialSubDepartment
  );
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadSubDepartments = async (pageToLoad: number = 1) => {
    try {
      await fetchSubDepartments(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching subdepartments:", error);
    }
  };

  const loadDepartments = async () => {
    try {
      const data = await fetchDepartments();
      setDepartments(data);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  useEffect(() => {
    loadSubDepartments(1);
    loadDepartments();
  }, []);

  const { filteredItems, handleSearch } = useSearch<SubDepartment>(
    subDepartmentList,
    ["name", "description", "phoneNumber", "code"]
  );
  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    loadSubDepartments,
    "The subdepartment has been deleted."
  );

  const handleEdit = (subdepartment: SubDepartment) => {
    // If it's an object, extract its id; if it's a string or number, convert it to number
    const departmentId =
      typeof subdepartment.department === "object" &&
      subdepartment.department !== null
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
  };
  const subdepartmentColumns = [
    { field: "name", header: "Name" },
    { field: "description", header: "Description" },
    { field: "phoneNumber", header: "Phone Number" },
    { field: "code", header: "Code" },
    {
      field: "department.name",
      header: "Department",
      body: (rowData: SubDepartment) =>
        typeof rowData.department === "object" ? rowData.department?.name : "",
    },
    {
      field: "actions",
      header: "Actions",
      body: (rowData: SubDepartment) => (
        <div className="flex gap-2">
          <CustomButton
            icon="pi pi-pencil"
            onClick={() => handleEdit(rowData)}
            className="p-button-info"
          />
          <CustomButton
            icon="pi pi-trash"
            onClick={() => confirmDelete(rowData.id)}
            className="p-button-danger"
          />
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add SubDepartment"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity(initialSubDepartment);
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit SubDepartment" : "Add New SubDepartment"}
              className="p-6 shadow-lg"
            >
              <SubDepartmentForm
                newEntity={newEntity}
                handleChange={handleChange}
                handleDepartmentChange={handleDepartmentChange}
                departments={departments}
                errors={errors}
              />
              <div className="flex justify-end gap-4 mt-6">
                <FormActions
                  isEditing={isEditing}
                  onSave={handleSave}
                  onUpdate={handleUpdate}
                  onCancel={handleCancelAction}
                  closeModal={() => setVisible(false)}
                  reload={loadSubDepartments}
                />
              </div>
            </Card>
          </div>
        </Dialog>
        <SearchComponent onSearch={handleSearch} />
      </div>
      <div className="card">
        <GenericDataTable
          data={filteredItems}
          columns={subdepartmentColumns}
          loading={loading}
          totalRecords={total}
          currentPage={currentPage}
          rowsPerPage={10}
          onPageChange={(page) => loadSubDepartments(page)}
          lazy={true}
          className="p-datatable-customers"
        />
      </div>
    </div>
  );
}
