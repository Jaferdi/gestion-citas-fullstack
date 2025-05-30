"use client";
import React, { useState, useEffect } from "react";
import { useGetOffices } from "../hooks/useGetOffices";
import { useDeleteOffice } from "../hooks/UseDeleteOffice";
import { useAddOffice } from "../hooks/UseAddOffices";
import { useUpdateOffice } from "../hooks/UseUpdateOffices";
import { useGetAllLocation } from "@/location/hooks/UseGetAllLocation";
import { useGetAllDepartments } from "@/departments/hooks/useGetAllDepartments";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Office } from "@/domain/entities/OfficesEntity";
import Card from "@/shared/components/Card/Card";
import { Department } from "@/domain/entities/DepartmentEntity";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import { useSearch } from "@/shared/hooks/UseSearch";
import FormActions from "@/shared/components/FormActions/FormActions";
import GenericDataTable, {
  ColumnConfig,
} from "@/shared/components/DataTable/GenericDataTable";
import OfficeForm from "../components/OfficesForm";
export default function OfficesContainer() {
  const { fetchOffices, offices, error, loading, total } = useGetOffices();
  const { deleteOffice } = useDeleteOffice();
  const { addOffice } = useAddOffice();
  const { updateOffice } = useUpdateOffice();
  const { fetchLocation, locations = [] } = useGetAllLocation();
  const { departmentList = [], fetchDepartments } = useGetAllDepartments();
  const initialState = {
    id: "",
    name: "",
    description: "",
    phone: "",
    floor: "",
    location: 0,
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
    errors,
  } = useEntityActions<Office>(
    addOffice,
    deleteOffice,
    updateOffice,
    initialState
  );

  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadOffices = async (pageToLoad: number = 1) => {
    try {
      await fetchOffices(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching Offices:", error);
    }
  };

  useEffect(() => {
    loadOffices(1);
    fetchLocation();
    fetchDepartments();
  }, []);

  const { filteredItems, handleSearch } = useSearch<Office>(offices, [
    "name",
    "description",
    "phone",
    "floor",
    "location",
    "department",
  ]);
  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    loadOffices,
    "The office has been deleted."
  );

  const handleEdit = (office: Office) => {
    const departmentId =
      typeof office.department === "object" && office.department !== null
        ? Number((office.department as Department).id)
        : Number(office.department);
    const locationId =
      typeof office.location === "object" && office.location !== null
        ? Number(office.location.id)
        : Number(office.location);
    setVisible(true);
    setIsEditing(true);
    setNewEntity({
      ...office,
      department: departmentId,
      location: locationId,
    });
  };

  const handleCancelAction = () => {
    handleCancel();
  };

  const officeColumn: ColumnConfig<Office>[] = [
    { field: "id", header: "ID", sortable: true },
    { field: "name", header: "Name", sortable: true },
    { field: "description", header: "Description", sortable: true },
    { field: "phone", header: "Phone", sortable: true },
    { field: "floor", header: "Floor", sortable: true },
    {
      field: "department.name",
      header: "Department",
      body: (rowData) =>
        typeof rowData.department === "object" ? rowData.department?.name : "",
    },
    {
      field: "location.name",
      header: "Location",
      body: (rowData) =>
        typeof rowData.location === "object" ? rowData.location?.name : "",
    },
    {
      field: "actions",
      header: "Actions",
      sortable: false,
      body: (rowData: Office) => (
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
          label="Add Office"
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
              title={isEditing ? "Edit Office" : "Add New Office"}
              className="p-6 shadow-lg"
            >
              <OfficeForm
                newEntity={newEntity}
                handleChange={handleChange}
                locations={locations}
                departments={departmentList}
                setNewEntity={setNewEntity}
                errors={errors}
              />

              <div className="flex justify-end gap-4 mt-6">
                <FormActions
                  isEditing={isEditing}
                  onSave={handleSave}
                  onUpdate={handleUpdate}
                  onCancel={handleCancelAction}
                  closeModal={() => setVisible(false)}
                  reload={loadOffices}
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
          columns={officeColumn}
          loading={loading}
          totalRecords={total}
          currentPage={currentPage}
          onPageChange={loadOffices}
          lazy={true}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        />
      </div>
    </div>
  );
}
