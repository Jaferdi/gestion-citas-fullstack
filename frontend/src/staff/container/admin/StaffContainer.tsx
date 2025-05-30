"use client";
import React, { useState, useEffect } from "react";
import { useGetStaff } from "@/staff/hooks/UseGetStaff";
import { useDeleteStaff } from "@/staff/hooks/UseDeleteStaff";
import { useAddStaff } from "@/staff/hooks/UseAddStaff";
import { useUpdateStaff } from "@/staff/hooks/UseUpdateStaff";
import { useGetAllDepartments } from "@/departments/hooks/useGetAllDepartments";
import { useGetAllRooms } from "@/room/hooks/useGetRooms";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Staff } from "@/domain/entities/StaffEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import Card from "@/shared/components/Card/Card";
import { DropdownChangeEvent } from "primereact/dropdown";
import { Room } from "@/domain/entities/RoomEntity";

import { useSearch } from "@/shared/hooks/UseSearch";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import FormActions from "@/shared/components/FormActions/FormActions";
import GenericDataTable from "@/shared/components/DataTable/GenericDataTable";
import StaffForm from "@/staff/components/admin/StaffForm";

export default function StaffContainer() {
  const { fetchStaff, staffList, loading, total } = useGetStaff();
  const { deleteStaff } = useDeleteStaff();
  const { addStaff } = useAddStaff();
  const { updateStaff } = useUpdateStaff();
  const { fetchDepartments } = useGetAllDepartments();
  const { fetchRooms } = useGetAllRooms();
  const initialStaff = {
    id: "",
    name: "",
    position: "",
    email: "",
    password: "",
    phoneNumber: "",
    photo: "",
    startTime: "",
    endTime: "",
    workDays: [],
    department: 0,
    subdepartment: 0,
    rooms: [],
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
  } = useEntityActions<Staff>(addStaff, deleteStaff, updateStaff, initialStaff);

  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [filteredSubDepartments, setFilteredSubDepartments] = useState<
    SubDepartment[]
  >([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const loadStaff = async (pageToLoad: number = 1) => {
    try {
      await fetchStaff(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching staff:", error);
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

  const loadRooms = async () => {
    try {
      const data = await fetchRooms();
      setRooms(data);
    } catch (error) {
      console.error("Error fetching rooms:", error);
    }
  };

  useEffect(() => {
    loadStaff(1);
    loadDepartments();
    loadRooms();
  }, []);

  const { filteredItems, handleSearch } = useSearch<Staff>(staffList, [
    "name",
    "position",
    "email",
    "phoneNumber",
    "department",
    "subdepartment",
  ]);
  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    loadStaff,
    "The staff has been deleted."
  );
  const handleCancelAction = (): void => {
    handleCancel();
  };
  const handleEdit = (staff: Staff) => {
    const departmentId =
      typeof staff.department === "object" && staff.department !== null
        ? Number((staff.department as Department).id)
        : Number(staff.department);

    const subdepartmentId =
      typeof staff.subdepartment === "object" && staff.subdepartment !== null
        ? Number((staff.subdepartment as SubDepartment).id)
        : Number(staff.subdepartment);

    const selectedDepartment = departments.find(
      (dep) => Number(dep.id) === departmentId
    );
    const subDeps = selectedDepartment?.subdepartments || [];
    setFilteredSubDepartments(subDeps);

    const roomIds =
      staff.rooms && Array.isArray(staff.rooms)
        ? staff.rooms.map((room) =>
            typeof room === "object" && room !== null
              ? Number((room as Room).id)
              : Number(room)
          )
        : [];

    setVisible(true);
    setIsEditing(true);
    setNewEntity({
      ...staff,
      department: departmentId,
      subdepartment: subdepartmentId,
      rooms: roomIds,
    });
  };

  const handleDepartmentChange = (e: DropdownChangeEvent) => {
    setNewEntity((prev) => ({
      ...prev,
      department: e.value,
      subdepartment: 0,
    }));
    const selectedDepartment = departments.find((dep) => dep.id === e.value);

    setFilteredSubDepartments(selectedDepartment?.subdepartments || []);
  };

  const handleSubDepartmentChange = (e: DropdownChangeEvent) => {
    setNewEntity((prev) => ({
      ...prev,
      subdepartment: e.target.value,
    }));
  };

  const handleRoomChange = (e: DropdownChangeEvent) => {
    const roomIds = Array.isArray(e.value)
      ? e.value.map((id) => (typeof id === "string" ? Number(id) : id))
      : [];
    setNewEntity((prev) => ({
      ...prev,
      rooms: roomIds,
    }));
  };
  const staffColumns = [
    { field: "name", header: "Name" },
    { field: "position", header: "Position" },
    { field: "email", header: "Email" },
    { field: "phoneNumber", header: "Phone Number" },
    {
      field: "department.name",
      header: "Department",
      body: (rowData: Staff) =>
        typeof rowData.department === "object" ? rowData.department?.name : "",
    },
    {
      field: "subdepartment.name",
      header: "SubDepartment",
      body: (rowData: Staff) =>
        typeof rowData.subdepartment === "object"
          ? rowData.subdepartment?.name
          : "",
    },
    {
      field: "startTime",
      header: "Start Time",
      body: (rowData: Staff) => rowData.startTime,
    },
    {
      field: "endTime",
      header: "End Time",
      body: (rowData: Staff) => rowData.endTime,
    },
    {
      field: "actions",
      header: "Actions",
      body: (rowData: Staff) => (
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
          label="Add Staff"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity(initialStaff);
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit Staff" : "Add New Staff"}
              className="p-6 shadow-lg"
            >
              <StaffForm
                newEntity={newEntity}
                handleChange={handleChange}
                departments={departments}
                subDepartments={filteredSubDepartments}
                rooms={rooms}
                handleDepartmentChange={handleDepartmentChange}
                handleSubDepartmentChange={handleSubDepartmentChange}
                handleRoomChange={handleRoomChange}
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
                  reload={loadStaff}
                />
              </div>
            </Card>
          </div>
        </Dialog>
        <SearchComponent onSearch={handleSearch} />
      </div>
      <div className="card">
        <GenericDataTable
          loading={loading}
          columns={staffColumns}
          data={filteredItems}
          totalRecords={total}
          currentPage={currentPage}
          onPageChange={(newPage) => loadStaff(newPage)}
          expandable={true}
          expansionTemplate={(data) => (
            <div className="p-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h6 className="font-bold">Work Days:</h6>
                  <p>
                    {data.workDays && Array.isArray(data.workDays)
                      ? data.workDays.join(", ")
                      : ""}
                  </p>
                </div>
                <div>
                  <h6 className="font-bold">Rooms:</h6>
                  <p>
                    {data.rooms && Array.isArray(data.rooms)
                      ? data.rooms
                          .map((room) =>
                            typeof room === "object" && room !== null
                              ? (room as Room).name
                              : room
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
