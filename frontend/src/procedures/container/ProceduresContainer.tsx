"use client";
import React, { useState, useEffect, useRef } from "react";
import { useGetPaginatedProcedure } from "../hooks/useGetPaginatedProcedures";
import { useDeleteProcedure } from "../hooks/UseDeleteProcedure";
import { useAddProcedures } from "../hooks/UseAddProcedure";
import { useUpdateProcedure } from "../hooks/UseUpdateProcedure";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { useGetAllDepartments } from "@/deparments/hooks/useGetAllDepartments";
import Card from "@/shared/components/Card/Card";
import { DropdownChangeEvent } from "primereact/dropdown";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import GenericDataTable, {
  ColumnConfig,
} from "@/shared/components/DataTable/GenericDataTable";
import { useSearch } from "@/shared/hooks/UseSearch";
import FormActions from "@/shared/components/FormActions/FormActions";
import ProcedureForm from "../components/ProceduresForm";
import { Toast } from "primereact/toast";
import { error } from "console";
export default function ProceduresContainer() {
  const toast = useRef<Toast>(null);
  const { fetchProcedures, procedureList, loading, total } =
    useGetPaginatedProcedure();
  const { deleteProcedure } = useDeleteProcedure();
  const { addProcedures } = useAddProcedures();
  const { updateProcedure } = useUpdateProcedure();
  const { fetchDepartments } = useGetAllDepartments();
  const initialState = {
    id: "",
    title: "",
    description: "",
    requiredFiles: [],
    priority: "",
    cost: 0,
    availability: "",
    department: 0,
    subdepartment: 0,
  };
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
    errors,
  } = useEntityActions<Procedures>(
    addProcedures,
    deleteProcedure,
    updateProcedure,
    initialState
  );

  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [filteredSubDepartments, setFilteredSubDepartments] = useState<
    SubDepartment[]
  >([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadProcedures = async (pageToLoad: number = 1) => {
    try {
      await fetchProcedures(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching procedures:", error);
      toast.current?.show({
        severity: "error",
        summary: "Error",
        detail: "Failed to load procedures. Please try again.",
      });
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
    loadProcedures(1);
    loadDepartments();
  }, []);

  const { filteredItems, handleSearch } = useSearch<Procedures>(procedureList, [
    "title",
    "description",
    "priority",
    "cost",
    "availability",
    "department",
    "subdepartment",
  ]);

  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    () => loadProcedures(currentPage),
    "The room has been deleted."
  );

  const handleEdit = (procedures: Procedures) => {
    // If it's an object, extract its id; if it's a string or number, convert it to number
    const departmentId =
      typeof procedures.department === "object" &&
      procedures.department !== null
        ? Number((procedures.department as Department).id)
        : Number(procedures.department);
    const subdepartmentId =
      typeof procedures.subdepartment === "object" &&
      procedures.subdepartment !== null
        ? Number((procedures.subdepartment as SubDepartment).id)
        : Number(procedures.subdepartment);
    setVisible(true);
    setIsEditing(true);
    setNewEntity({
      ...procedures,
      department: departmentId,
      subdepartment: subdepartmentId,
    });
  };

  const handleCancelAction = (): void => {
    handleCancel();
  };

  const handleDepartmentChange = (e: DropdownChangeEvent) => {
    setNewEntity((prev) => ({
      ...prev,
      department: e.value,
      subdepartment: 0,
    }));
    const selectedDepartment = departments.find((dep) => dep.id === e.value);

    setFilteredSubDepartments(selectedDepartment?.subdepartments || []);

    console.log("Selected department ID:", e.value);
  };

  const handleSubDepartmentChange = (e: DropdownChangeEvent) => {
    setNewEntity((prev) => ({
      ...prev,
      subdepartment: e.value,
    }));
    console.log("Selected subdepartment ID:", e.value);
  };

  const procedureColumns: ColumnConfig<Procedures>[] = [
    { field: "id", header: "ID", sortable: true },
    { field: "title", header: "Title", sortable: true },
    { field: "description", header: "Description", sortable: true },
    { field: "priority", header: "Priority", sortable: true },
    { field: "cost", header: "Cost", sortable: true },
    { field: "availability", header: "Availability", sortable: true },
    {
      field: "department.name",
      header: "Department",
      body: (rowData) =>
        typeof rowData.department === "object" ? rowData.department?.name : "",
    },
    {
      field: "subdepartment.name",
      header: "Subdepartment",
      body: (rowData) =>
        typeof rowData.subdepartment === "object"
          ? rowData.subdepartment?.name
          : "",
    },
    {
      field: "actions",
      header: "Actions",
      sortable: false,
      body: (rowData : Procedures) => (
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
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add Procedure"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity(initialState);
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit Procedure" : "Add New Procedure"}
              className="p-6 shadow-lg"
            >
              <ProcedureForm
                newEntity={newEntity}
                setNewEntity={setNewEntity}
                handleChange={handleChange}
                departments={departments}
                filteredSubDepartments={filteredSubDepartments}
                handleDepartmentChange={handleDepartmentChange}
                handleSubDepartmentChange={handleSubDepartmentChange}
                errors={errors}
              />
              <div className="flex justify-end gap-4 mt-6">
                <FormActions
                  isEditing={isEditing}
                  onSave={handleSave}
                  onUpdate={handleUpdate}
                  onCancel={handleCancelAction}
                  closeModal={() => setVisible(false)}
                  reload={loadProcedures}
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
          columns={procedureColumns}
          loading={loading}
          totalRecords={total}
          currentPage={currentPage}
          onPageChange={loadProcedures}
          lazy={true}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        />
      </div>
    </div>
  );
}
