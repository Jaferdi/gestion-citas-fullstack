"use client";
import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useGetRoomPaginated } from "../hooks/useGetRoomPaginated";
import { useDeleteRoom } from "../hooks/useDeleteRoom";
import { useAddRoom } from "../hooks/useAddRoom";
import { useUpdateRoom } from "../hooks/useUpdateRoom";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Room } from "@/domain/entities/RoomEntity";
import { Location } from "@/domain/entities/LocationEntity";
import { useGetAllLocation } from "@/location/hooks/UseGetAllLocation";
import Card from "@/shared/components/Card/Card";
import Swal from "sweetalert2";
import { ProgressSpinner } from "primereact/progressspinner";
import { Dropdown } from "primereact/dropdown";

export default function RoomContainer() {
  const { fetchRooms, roomsList, loading, total } = useGetRoomPaginated();
  const { deleteRoom } = useDeleteRoom();
  const { addRoom } = useAddRoom();
  const { updateRoom } = useUpdateRoom();
  const { fetchLocation } = useGetAllLocation();
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
  } = useEntityActions<Room>(
    addRoom,
    deleteRoom,
    updateRoom,
    {
      id: "",
      name: "",
      address: "",
      location: 0,
    },
    async () => {
      await loadRooms();
      setVisible(false);
    },
    async () => {
      setVisible(false);
      setIsEditing(false);
      setNewEntity({
        id: "",
        name: "",
        address: "",
        location: 0,
      });
    }
  );

  const [filteredRooms, setFilteredRooms] = useState<Room[]>([]);
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [location, setLocation] = useState<Location[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadRooms = async (pageToLoad: number = 1) => {
    try {
      await fetchRooms(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching rooms:", error);
    }
  };

  const loadLocations = async () => {
    try {
      const data = await fetchLocation();
      setLocation(data);

      console.log("Locations loaded:", data);
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };

  useEffect(() => {
    loadRooms(1);
    loadLocations();
  }, []);

  useEffect(() => {
    setFilteredRooms(roomsList);
  }, [roomsList]);

  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      setFilteredRooms(roomsList);
    } else {
      const filtered = roomsList.filter(
        (rm) =>
          rm.name.toLowerCase().includes(query.toLowerCase()) ||
          rm.address.toLowerCase().includes(query.toLowerCase()) ||
          rm.location?.toString().toLowerCase().includes(query.toLowerCase())
      );
      setFilteredRooms(filtered);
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
        await loadRooms(currentPage);
        Swal.fire("Deleted!", "The room has been deleted.", "success");
      }
    });
  };
  const handleEdit = (room: Room) => {
    // If it's an object, extract its id; if it's a string or number, convert it to number
    const locationId =
      typeof room.location === "object" && room.location !== null
        ? Number((room.location as Location).id)
        : Number(room.location);
    setVisible(true);
    setIsEditing(true);
    setNewEntity({
      ...room,
      location: locationId,
    });
  };

  const handleCancelAction = (): void => {
    handleCancel();
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add room"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity({
              id: "",
              name: "",
              address: "",
              location: 0,
            });
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit room" : "Add New room"}
              className="p-6 shadow-lg"
            >
              <div className="space-y-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <div>
                  <InputText
                    id="name"
                    placeholder="Room Name"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                  <InputText
                    id="address"
                    placeholder="Address"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.address}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Location
                  </label>
                  <Dropdown
                    id="location"
                    value={newEntity.location}
                    options={location}
                    onChange={(e) => {
                      setNewEntity((prev: Room) => ({
                        ...prev,
                        location: e.value,
                      }));
                    }}
                    optionLabel="name"
                    optionValue="id"
                    placeholder="Select a Location"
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
                      : handleSave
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
            <DataTable
              value={filteredRooms}
              paginator
              rows={10}
              paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
              lazy
              totalRecords={total}
              first={(currentPage - 1) * 10}
              onPage={(e) => {
                loadRooms(Math.floor(e.first / e.rows) + 1);
              }}
            >
              <Column
                field="id"
                header="ID"
                sortable
              ></Column>
              <Column
                field="name"
                header="Name"
                sortable
              ></Column>
              <Column field="address" header="Address" sortable></Column>
              <Column
                field="location.name"
                header="Location"
                sortable
                body={(rowData) => rowData.location?.name}
              />

              <Column
                field="actions"
                header="Actions"
                sortable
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
