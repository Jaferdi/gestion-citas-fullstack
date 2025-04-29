"use client";
import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useGetLocation } from "../hooks/UseGetLocation";
import { useDeleteLocation } from "../hooks/UseDeleteLocation";
import { useAddLocation } from "../hooks/UseAddLocation";
import { useUpdateLocation } from "../hooks/UseUpdateLocation";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Location } from "@/domain/entities/LocationEntity";
import Card from "@/shared/components/Card/Card";
import Swal from "sweetalert2";
import { ProgressSpinner } from "primereact/progressspinner";
export default function LocationsContainer() {
  const {
    fetchLocation,
    locations,
    error,
    loading: fetchLoading,
    totalLocation,
  } = useGetLocation();
  const { deleteLocation } = useDeleteLocation();
  const { addLocation } = useAddLocation();
  const { updateLocation } = useUpdateLocation();
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
  } = useEntityActions<Location>(
    addLocation,
    deleteLocation,
    updateLocation,
    { id: "", name: "", postalCode: "", autonomous_community: "" },
    async () => {
      await loadLocations();
      setVisible(false);
    },
    async () => {
      setVisible(false);
      setIsEditing(false);
      setNewEntity({
        id: "",
        name: "",
        postalCode: "",
        autonomous_community: "",
      });
    }
  );

  const [filteredLocations, setFilteredLocations] = useState<Location[]>([]);
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadLocations = async (pageToLoad: number = 1) => {
    try {
      await fetchLocation(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };

  useEffect(() => {
    loadLocations(1);
  }, []);

  useEffect(() => {
    setFilteredLocations(locations);
  }, [locations]);

  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      setFilteredLocations(locations);
    } else {
      const filtered = locations.filter(
        (lct) =>
          lct.name?.toLowerCase().includes(query.toLowerCase()) ||
          lct.postalCode?.toLowerCase().includes(query.toLowerCase()) ||
          lct.autonomous_community?.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredLocations(filtered);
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
        await loadLocations(currentPage);
        setFilteredLocations((prev) => prev.filter((lct) => lct.id !== id));
        Swal.fire("Deleted!", "The location has been deleted.", "success");
      }
    });
  };

  const handleEdit = (location: Location) => {
    setVisible(true);
    setIsEditing(true);
    Object.assign(newEntity, location);
  };

  const handleCancelAction = () => {
    handleCancel();
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add Location"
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
                    placeholder="Location Name"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <InputText
                    id="postalCode"
                    placeholder="Postal Code"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.postalCode}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <InputText
                    id="autonomous_community"
                    placeholder="Autonomous Community"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.autonomous_community}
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
              value={filteredLocations}
              paginator
              rows={10}
              
              paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
              lazy
              totalRecords={totalLocation}
              first={(currentPage - 1) * 10}
              onPage={(e) => {
                const newPage = Math.floor(e.first / e.rows) + 1;
                loadLocations(newPage);
              }}
            >
              <Column
                field="id"
                header="ID"
                sortable
                style={{ width: "20%" }}
              ></Column>
              <Column
                field="name"
                header="Name"
                sortable
                style={{ width: "20%" }}
              ></Column>
              <Column
                field="postalCode"
                header="Postal Code"
                sortable
                style={{ width: "20%" }}
              ></Column>
              <Column
                field="autonomous_community"
                header="Autonomous Community"
                sortable
                style={{ width: "20%" }}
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
