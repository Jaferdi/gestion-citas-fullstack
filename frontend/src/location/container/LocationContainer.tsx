"use client";
import React, { useState, useEffect } from "react";
import { useGetLocation } from "../hooks/UseGetLocation";
import { useDeleteLocation } from "../hooks/UseDeleteLocation";
import { useAddLocation } from "../hooks/UseAddLocation";
import { useUpdateLocation } from "../hooks/UseUpdateLocation";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Location } from "@/domain/entities/LocationEntity";
import Card from "@/shared/components/Card/Card";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import { useSearch } from "@/shared/hooks/UseSearch";
import FormActions from "@/shared/components/FormActions/FormActions";
import GenericDataTable, {
  ColumnConfig,
} from "@/shared/components/DataTable/GenericDataTable";
import LocationForm from "../components/LocationForm";
import { Department } from "@/domain/entities/DepartmentEntity";
import { useGetAllDepartments } from "@/departments/hooks/useGetAllDepartments";

export default function LocationsContainer() {
  const {
    fetchLocation,
    locations,
    loading: fetchLoading,
    totalLocation,
  } = useGetLocation();
  const { deleteLocation } = useDeleteLocation();
  const { addLocation } = useAddLocation();
  const { updateLocation } = useUpdateLocation();
  const { fetchDepartments } = useGetAllDepartments();
  const initialLocation = {
    id: "",
    name: "",
    postalCode: "",
    autonomous_community: "",
    departments: [],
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
  } = useEntityActions<Location>(
    addLocation,
    deleteLocation,
    updateLocation,
    initialLocation
  );

  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [departments, setDepartments] = useState<Department[]>([]);
  const loadLocations = async (pageToLoad: number = 1) => {
    try {
      await fetchLocation(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };
  const loadDepartments = async () => {
    try {
      const response = await fetchDepartments();
      setDepartments(response);
    } catch (error) {
      console.error("Error fetching departments:", error);
    }
  };

  useEffect(() => {
    loadLocations(1);
    loadDepartments();
  }, []);

  const { filteredItems, handleSearch } = useSearch<Location>(locations, [
    "name",
    "postalCode",
    "autonomous_community",
  ]);
  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    loadLocations,
    "The location has been deleted."
  );

  const handleEdit = (location: Location) => {
    setVisible(true);
    setIsEditing(true);

    const formattedDepartments = location.departments
      ?.map((dept) => (typeof dept === "object" ? dept.id : Number(dept)))
      .filter((id): id is number => typeof id === "number");

    setNewEntity({
      ...location,
      departments: formattedDepartments || [],
    });
  };

  const handleCancelAction = () => {
    handleCancel();
  };
  const handleDepartmentsChange = (e: { value: any[] }) => {
    setNewEntity((prev) => ({ ...prev, departments: e.value }));
  };

  const locationColumns: ColumnConfig<Location>[] = [
    { field: "id", header: "ID", sortable: true },
    { field: "name", header: "Location Name", sortable: true },
    { field: "postalCode", header: "Postal Code", sortable: true },
    {
      field: "autonomous_community",
      header: "Autonomous Community",
      sortable: true,
    },
    {
      field: "actions",
      header: "Actions",
      sortable: false,
      body: (rowData: Location) => (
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
          label="Add Location"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity(initialLocation);
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit Location" : "Add New Location"}
              className="p-6 shadow-lg"
            >
              <LocationForm
                newEntity={newEntity}
                handleChange={handleChange}
                errors={errors}
                handleMultiSelectChange={handleDepartmentsChange}
                departments={departments}
              />

              <div className="flex justify-end gap-4 mt-6">
                <FormActions
                  isEditing={isEditing}
                  onSave={handleSave}
                  onUpdate={handleUpdate}
                  onCancel={handleCancelAction}
                  closeModal={() => setVisible(false)}
                  reload={loadLocations}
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
          columns={locationColumns}
          loading={fetchLoading}
          totalRecords={totalLocation}
          currentPage={currentPage}
          rowsPerPage={10}
          onPageChange={(page) => loadLocations(page)}
          expandable={true}
          expansionTemplate={(data) => (
            <div className="p-3">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <h6 className="font-bold whitespace-nowrap m-0">
                    Departments:
                  </h6>
                  <p className="m-0">
                    {data.departments && Array.isArray(data.departments)
                      ? data.departments
                          .map((dept) =>
                            typeof dept === "object" && dept !== null
                              ? (dept as Department).name
                              : dept
                          )
                          .join(", ")
                      : ""}
                  </p>
                </div>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}
