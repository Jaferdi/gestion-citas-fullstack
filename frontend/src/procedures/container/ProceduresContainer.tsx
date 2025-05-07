"use client";
import React, { useState, useEffect } from "react";
import { useGetPaginatedProcedure } from "../hooks/useGetPaginatedProcedures";
import { useDeleteProcedure } from "../hooks/UseDeleteProcedure";
import { useAddProcedures } from "../hooks/UseAddProcedure";
import { useUpdateProcedure } from "../hooks/UseUpdateProcedure";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { useGetAllDepartments } from "@/deparments/hooks/useGetAllDepartments";
import Card from "@/shared/components/Card/Card";
import { Chips } from "primereact/chips";
import { Dropdown, DropdownChangeEvent } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import {
  departmentOptionTemplate,
  subDepartmentOptionTemplate,
} from "@/shared/templates/OptionTemplates";
import GenericDataTable, {
  ColumnConfig,
} from "@/shared/components/DataTable/GenericDataTable";
import { useSearch } from "@/shared/hooks/UseSearch";
import { init } from "next/dist/compiled/webpack/webpack";

export default function ProceduresContainer() {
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
  } = useEntityActions<Procedures>(
    addProcedures,
    deleteProcedure,
    updateProcedure,
    initialState,
    async () => {
      await loadProcedures();
      setVisible(false);
    },
    async () => {
      setVisible(false);
      setIsEditing(false);
      setNewEntity(initialState);
    }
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


  const { filteredItems, handleSearch } = useSearch<Procedures>(
    procedureList,
    ["title", "description", "priority", "cost", "availability", "department", "subdepartment"]
  );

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
      body: (rowData) => (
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
              <div className="space-y-4">
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Title
                </label>
                <div>
                  <InputText
                    id="title"
                    placeholder="Procedure Title"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.title}
                    onChange={handleChange}
                  />
                </div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Description
                </label>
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
                  <label
                    htmlFor="priority"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Priority
                  </label>
                  <Dropdown
                    id="priority"
                    value={newEntity.priority}
                    options={[
                      { label: "Low", value: "low" },
                      { label: "Medium", value: "medium" },
                      { label: "High", value: "high" },
                    ]}
                    onChange={(e) =>
                      setNewEntity((prev) => ({
                        ...prev,
                        priority: e.value,
                      }))
                    }
                    placeholder="Select Priority"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cost"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Cost
                  </label>
                </div>
                <div>
                  <InputNumber
                    id="cost"
                    placeholder="Cost"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.cost}
                    onValueChange={(e) => {
                      setNewEntity((prev) => ({
                        ...prev,
                        cost: e.value ?? 0,
                      }));
                    }}
                    mode="decimal"
                    minFractionDigits={2}
                    maxFractionDigits={2}
                  />
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="requiredFiles"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Required Files
                  </label>
                  <div className="p-input-filled">
                    <Chips
                      id="requiredFiles"
                      value={newEntity.requiredFiles}
                      onChange={(e) => {
                        const cleanedValues = e.value
                          ? e.value.map((v) => v.trim()).filter((v) => v !== "")
                          : [];

                        setNewEntity((prev) => ({
                          ...prev,
                          requiredFiles: cleanedValues,
                        }));
                      }}
                      className="w-full p-chips-custom boxShadowrounded-lg shadow-sm"
                      max={10}
                      separator=","
                      allowDuplicate={false}
                    />
                  </div>
                  <small className="text-gray-500 mt-1 block">
                    Example: "ID Card", "Passport", "Birth Certificate" (press
                    Enter or comma after each)
                  </small>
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

                <div>
                  <label
                    htmlFor="subdepartment"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Subdepartment
                  </label>
                  <Dropdown
                    id="subdepartment"
                    value={newEntity.subdepartment}
                    options={filteredSubDepartments}
                    onChange={handleSubDepartmentChange}
                    optionLabel="name"
                    optionValue="id"
                    placeholder="Select a Subdepartment"
                    itemTemplate={subDepartmentOptionTemplate}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6">
                <CustomButton
                  label={isEditing ? "Update" : "Save"}
                  icon="pi pi-check"
                  onClick={
                    isEditing
                      ? async () => {
                          await handleUpdate();
                          setVisible(false);
                        }
                      : async () => {
                          handleSave();
                        }
                  }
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
