"use client";
import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useGetOffices } from "../hooks/useGetOffices";
import { useDeleteOffice } from "../hooks/UseDeleteOffice";
import { useAddOffice } from "../hooks/UseAddOffices";
import { useUpdateOffice } from "../hooks/UseUpdateOffices";
import { useGetAllLocation } from "@/location/hooks/UseGetAllLocation";
import { useGetAllDepartments } from "@/deparments/hooks/useGetAllDepartments";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Office } from "@/domain/entities/OfficesEntity";
import Card from "@/shared/components/Card/Card";
import Swal from "sweetalert2";
import { ProgressSpinner } from "primereact/progressspinner";
import { Dropdown } from "primereact/dropdown";
import { Department } from "@/domain/entities/DepartmentEntity";
import { Location } from "@/domain/entities/LocationEntity";
export default function OfficesContainer() {
  const {
    fetchOffices,
    offices,
    error,
    loading: fetchLoading,
    total,
  } = useGetOffices();
  const { deleteOffice } = useDeleteOffice();
  const { addOffice } = useAddOffice();
  const { updateOffice } = useUpdateOffice();
  const { fetchLocation, locations = [] } = useGetAllLocation();
  const { departmentList = [],fetchDepartments } = useGetAllDepartments();
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
  } = useEntityActions<Office>(
    addOffice,
    deleteOffice,
    updateOffice,
    {
      id: "",
      name: "",
      description: "",
      phone: "",
      floor: "",
      location: 0,
      department: 0,
    },
    async () => {
      await loadOffices();
      setVisible(false);
    },
    async () => {
      setVisible(false);
      setIsEditing(false);
      setNewEntity({
        id: "",
        name: "",
        description: "",
        phone: "",
        floor: "",
        location: 0,
        department: 0,
      });
    }
  );

  const [filteredOffices, setFilteredOffices] = useState<Office[]>([]);
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadOffices = async (pageToLoad: number = 1) => {
    try {
      await fetchOffices(pageToLoad, 20);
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

  useEffect(() => {
    setFilteredOffices(offices);
  }, [offices]);

  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      setFilteredOffices(offices);
    } else {
      const filtered = offices.filter(
        (ofc) =>
          ofc.name?.toLowerCase().includes(query.toLowerCase()) ||
          ofc.description?.toLowerCase().includes(query.toLowerCase()) ||
          ofc.phone?.toLowerCase().includes(query.toLowerCase()) ||
          ofc.floor?.toString().includes(query.toLowerCase()) ||
          ofc.location?.toString().includes(query.toLowerCase()) ||
          ofc.department?.toString().includes(query.toLowerCase())
      );
      setFilteredOffices(filtered);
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
        await loadOffices(currentPage);
        setFilteredOffices((prev) => prev.filter((d) => d.id !== id));
        Swal.fire("Deleted!", "The Office has been deleted.", "success");
      }
    });
  };

  const handleEdit = (office: Office) => {
    const departmentId =
      typeof office.department === "object" && office.department !== null
        ? Number((office.department as Department).id)
        : Number(office.department);
    const locationId =
      typeof office.location === "object" && office.location !== null
        ? Number((office.location as Location).id)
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
              <div className="space-y-4">
             
                <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                  <InputText
                    id="name"
                    placeholder="Office Name"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                  <InputText
                    id="description"
                    placeholder="Description"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.description}
                    onChange={handleChange}
                  />
                </div>

                <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                  <InputText
                    id="phone"
                    placeholder="Phone Number"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.phone}
                    onChange={handleChange}
                  />
                </div>
                <label htmlFor="floor" className="block text-sm font-medium text-gray-700 mb-1">
                  Floor
                </label>
                <div>
                  <InputText
                    id="floor"
                    placeholder="Floor"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.floor}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  {error && <div className="error-message">{error}</div>}
                  <Dropdown
                    value={newEntity.location}
                    options={locations}
                    onChange={(e) => {
                      setNewEntity((prev) => ({
                        ...prev,
                        location: e.value,
                      }));
                    }}
                    optionLabel="name"
                    optionValue="id"
                    placeholder="Select Location"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
                  />
                </div>
                <div>
                  {error && <div className="error-message">{error}</div>}
                  <Dropdown
                    value={newEntity.department}
                    options={departmentList}
                    onChange={(e) => {
                      setNewEntity((prev) => ({
                        ...prev,
                        department: e.value,
                      }));
                    }}
                    optionLabel="name"
                    optionValue="id"
                    placeholder="Select Department"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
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
              value={filteredOffices}
              paginator
              rows={10}
              paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
              lazy
              totalRecords={total}
              first={(currentPage - 1) * 10}
              onPage={(e) => {
                const newPage = Math.floor(e.first / e.rows) + 1;
                loadOffices(newPage);
              }}
            >
              <Column field="id" header="ID" sortable></Column>
              <Column field="name" header="Name" sortable></Column>
              <Column
                field="description"
                header="Description"
                sortable
              ></Column>
              <Column field="phone" header="Phone Number" sortable></Column>
              <Column field="floor" header="Floor" sortable></Column>

              <Column
                field="location.name"
                header="Location"
                sortable
                body={(rowData) => rowData.location?.name || "No location"}
              ></Column>

              <Column
                field="department.name"
                header="Department"
                sortable
                body={(rowData) => rowData.department?.name || "No department"}
              ></Column>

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
