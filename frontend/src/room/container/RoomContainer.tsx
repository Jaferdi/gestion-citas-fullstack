"use client";
import React, { useState, useEffect } from "react";
import { useGetRoomPaginated } from "../hooks/useGetRoomPaginated";
import { useDeleteRoom } from "../hooks/useDeleteRoom";
import { useAddRoom } from "../hooks/useAddRoom";
import { useUpdateRoom } from "../hooks/useUpdateRoom";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Room } from "@/domain/entities/RoomEntity";
import { Location } from "@/domain/entities/LocationEntity";
import { useGetAllLocation } from "@/location/hooks/UseGetAllLocation";
import Card from "@/shared/components/Card/Card";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import { useSearch } from "@/shared/hooks/UseSearch";
import FormActions from "@/shared/components/FormActions/FormActions";
import GenericDataTable, {
  ColumnConfig,
} from "@/shared/components/DataTable/GenericDataTable";
import RoomForm from "../components/RoomForm";
import { error } from "console";
export default function RoomContainer() {
  const { fetchRooms, roomsList, loading, total } = useGetRoomPaginated();
  const { deleteRoom } = useDeleteRoom();
  const { addRoom } = useAddRoom();
  const { updateRoom } = useUpdateRoom();
  const { fetchLocation } = useGetAllLocation();
  const initialRoom = {
    id: "",
    name: "",
    address: "",
    location: 0,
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
  } = useEntityActions<Room>(addRoom, deleteRoom, updateRoom, initialRoom);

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
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };

  useEffect(() => {
    loadRooms(1);
    loadLocations();
  }, []);

  const { filteredItems, handleSearch } = useSearch<Room>(roomsList, [
    "name",
    "address",
    "location",
  ]);

  const handleEdit = (room: Room) => {
    // If it's an object, extract its id; if it's a string or number, convert it to number
    const locationId =
      typeof room.location === "object" && room.location !== null
        ? Number(room.location.id)
        : Number(room.location);
    setVisible(true);
    setIsEditing(true);
    setNewEntity({
      ...room,
      location: locationId,
    });
  };

  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    loadRooms,
    "The room has been deleted."
  );

  const handleCancelAction = (): void => {
    handleCancel();
  };
  const roomColumn: ColumnConfig<Room>[] = [
    { field: "id", header: "ID", sortable: true },
    { field: "name", header: "Name", sortable: true },
    { field: "address", header: "Address", sortable: true },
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
      body: (rowData: Room) => (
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
          label="Add room"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity(initialRoom);
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit room" : "Add New room"}
              className="p-6 shadow-lg"
            >
              <RoomForm
                newEntity={newEntity}
                handleChange={handleChange}
                locations={location}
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
                  reload={loadRooms}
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
          columns={roomColumn}
          loading={loading}
          totalRecords={total}
          currentPage={currentPage}
          onPageChange={loadRooms}
          lazy={true}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
        />
      </div>
    </div>
  );
}
