"use client";
import React, { useState, useEffect } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { useGetStaff } from "../hooks/UseGetStaff";
import { useDeleteStaff } from "../hooks/UseDeleteStaff";
import { useAddStaff } from "../hooks/UseAddStaff";
import { useUpdateStaff } from "../hooks/UseUpdateStaff";
import { useGetAllDepartments } from "@/deparments/hooks/useGetAllDepartments";
import { useGetAllSubSubdepartment } from "@/subdepartments/hooks/useGetAllSubDepartments";
import { useGetAllRooms } from "@/room/hooks/useGetRooms";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import InputText from "@/shared/components/InputText/InputText";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Staff } from "@/domain/entities/StaffEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import Card from "@/shared/components/Card/Card";
import Swal from "sweetalert2";
import { ProgressSpinner } from "primereact/progressspinner";
import { Dropdown, DropdownChangeEvent } from "primereact/dropdown";
import { Calendar } from "primereact/calendar";
import { Room } from "@/domain/entities/RoomEntity";
import { MultiSelect } from "primereact/multiselect";

export default function StaffContainer() {
  const { fetchStaff, staffList, loading, total } = useGetStaff();
  const { deleteStaff } = useDeleteStaff();
  const { addStaff } = useAddStaff();
  const { updateStaff } = useUpdateStaff();
  const { fetchDepartments } = useGetAllDepartments();
  const { fetchSubdepartments } = useGetAllSubSubdepartment();
  const { fetchRooms } = useGetAllRooms();
  const {
    newEntity,
    handleChange,
    handleSave,
    handleDelete,
    handleUpdate,
    handleCancel,
    setNewEntity,
  } = useEntityActions<Staff>(
    addStaff,
    deleteStaff,
    updateStaff,
    {
      id: "",
      name: "",
      position: "",
      email: "",
      password: "",
      phoneNumber: "",
      photo: "",
      startTime: "",
      endTime: "",
      workDays: [], // Default to an empty array
      department: 0, // Default to 0
      subdepartment: 0, // Default to 0
      rooms: [], // Default to an empty array
    },
    async () => {
      await loadStaff();
      setVisible(false);
    },
    async () => {
      setVisible(false);
      setIsEditing(false);
      setNewEntity({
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
      });
    }
  );

  const [filteredStaff, setFilteredStaff] = useState<Staff[]>([]);
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [subDepartments, setSubDepartments] = useState<SubDepartment[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]); 
  const [currentPage, setCurrentPage] = useState<number>(1);

  const formatTime = (date: Date) => {
    if (date instanceof Date && !isNaN(date.getTime())) {
      const hours = date.getHours().toString().padStart(2, "0");
      const minutes = date.getMinutes().toString().padStart(2, "0");
      const seconds = date.getSeconds().toString().padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`;
    }
    return '';  
  };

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

  const loadSubDepartments = async () => {
    try {
      const data = await fetchSubdepartments();
      setSubDepartments(data);
    } catch (error) {
      console.error("Error fetching subdepartments:", error);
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
    loadSubDepartments();
    loadRooms();
  }, []);

  useEffect(() => {
    setFilteredStaff(staffList);
  }, [staffList]);

  useEffect(() => {
    console.log("Rendering newEntity:", newEntity);
  }, [newEntity]);

  const handleSearch = (query: string) => {
    if (query.trim() === "") {
      setFilteredStaff(staffList);
    } else {
      const filtered = staffList.filter(
        (staff) =>
          staff.name.toLowerCase().includes(query.toLowerCase()) ||
          staff.position.toLowerCase().includes(query.toLowerCase()) ||
          staff.email.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredStaff(filtered);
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
        await loadStaff(currentPage);
        Swal.fire("Deleted!", "The staff member has been deleted.", "success");
      }
    });
  };
  const handleEdit = (staff: Staff) => {
    // If it's an object, extract its id; if it's a string or number, convert it to number
    const department =
      typeof staff.department === "object" && staff.department !== null
        ? Number((staff.department as Department).id)
        : Number(staff.department);

    const subdepartment =
      typeof staff.subdepartment === "object" && staff.subdepartment !== null
        ? Number((staff.subdepartment as SubDepartment).id)
        : Number(staff.subdepartment);

    setVisible(true);
    setIsEditing(true);
    setNewEntity({
      ...staff,
      department: department,
      subdepartment: subdepartment,
    });
  };

  const handleCancelAction = (): void => {
    handleCancel();
  };

  const handleDepartmentChange = (e: DropdownChangeEvent) => {
    setNewEntity((prev) => ({
      ...prev,
      department: Number(e.target.value),
    }));
  };

  const handleSubDepartmentChange = (e: DropdownChangeEvent) => {
    setNewEntity((prev) => ({
      ...prev,
      subdepartment: Number(e.target.value),
    }));
  };

  const handleRoomChange = (e: DropdownChangeEvent) => {
    setNewEntity((prev) => ({
      ...prev,
      rooms: e.value.map(Number),
    }));
  };

  const departmentOptionTemplate = (option: Department) => {
    return (
      <div className="flex align-items-center">
        <span>{option.name}</span>
      </div>
    );
  };

  const subDepartmentOptionTemplate = (option: SubDepartment) => {
    return (
      <div className="flex align-items-center">
        <span>{option.name}</span>
      </div>
    );
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <CustomButton
          label="Add Staff"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity({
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
            });
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit Staff" : "Add New Staff"}
              className="p-6 shadow-lg"
            >
              <div className="space-y-4">
                <div>
                  <InputText
                    id="name"
                    placeholder="Name"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.name}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <InputText
                    id="position"
                    placeholder="Position"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.position}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <InputText
                    id="email"
                    placeholder="Email"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.email}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <InputText
                    id="password"
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.password}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <InputText
                    id="phoneNumber"
                    placeholder="Phone Number"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.phoneNumber}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <InputText
                    id="photo"
                    placeholder="Photo URL"
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={newEntity.photo}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label
                  htmlFor="startTime"
                  className="block text-sm font-medium text-gray-700 mb-1"
                  >
                  Start Time
                  </label>
                  <Calendar
                  id="startTime"
                  value={
                    newEntity.startTime
                    ? new Date(`1970-01-01T${newEntity.startTime}`)
                    : null
                  }
                  onChange={(e) => {
                    const formattedStartTime = e.value
                    ? formatTime(new Date(e.value))
                    : "";
                    setNewEntity((prev) => ({
                    ...prev,
                    startTime: formattedStartTime,
                    }));
                  }}
                  showIcon
                  timeOnly
                  className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
                  />
                </div>

                <div>
                  <label
                  htmlFor="endTime"
                  className="block text-sm font-medium text-gray-700 mb-1"
                  >
                  End Time
                  </label>
                  <Calendar
                  id="endTime"
                  value={
                    newEntity.endTime
                    ? new Date(`1970-01-01T${newEntity.endTime}`)
                    : null
                  }
                  onChange={(e) => {
                    const formattedEndTime = e.value
                    ? formatTime(new Date(e.value))
                    : "";
                    setNewEntity((prev) => ({
                    ...prev,
                    endTime: formattedEndTime,
                    }));
                  }}
                  showIcon
                  timeOnly
                  className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="workDays"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Work Days
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday",
                    ].map((day) => (
                      <div key={day} className="flex items-center">
                        <input
                          type="checkbox"
                          id={day}
                          value={day}
                          checked={newEntity.workDays.includes(day)}
                          onChange={(e) => {
                            const { checked, value } = e.target;
                            setNewEntity((prev) => ({
                              ...prev,
                              workDays: checked
                                ? [...prev.workDays, value]
                                : prev.workDays.filter((d) => d !== value),
                            }));
                          }}
                          className="mr-2"
                        />
                        <label htmlFor={day} className="text-sm text-gray-700">
                          {day}
                        </label>
                      </div>
                    ))}
                  </div>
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
                    SubDepartment
                  </label>
                  <Dropdown
                    id="subdepartment"
                    value={newEntity.subdepartment}
                    options={subDepartments}
                    onChange={handleSubDepartmentChange}
                    optionLabel="name"
                    optionValue="id"
                    placeholder="Select a SubDepartment"
                    itemTemplate={subDepartmentOptionTemplate}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rooms"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Rooms
                  </label>
                  <MultiSelect
                    id="rooms"
                    value={newEntity.rooms ?? []}
                    placeholder="Select Rooms"
                    onChange={handleRoomChange}
                    options={rooms}
                    optionLabel="name"
                    optionValue="id"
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
          <DataTable
            value={filteredStaff}
            paginator
            rows={10}
            paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
            lazy
            totalRecords={total}
            first={(currentPage - 1) * 10}
            onPage={(e) => {
              const newPage = Math.floor(e.first / e.rows) + 1;
              loadStaff(newPage);
            }}
          >
            <Column field="id" header="ID" sortable></Column>
            <Column field="name" header="Name" sortable></Column>
            <Column field="position" header="Position" sortable></Column>
            <Column field="email" header="Email" sortable></Column>
            <Column field="phoneNumber" header="Phone Number" sortable></Column>
            <Column field="status" header="Status" sortable></Column>
            <Column field="startTime" header="Start Time" sortable></Column>
            <Column field="endTime" header="End Time" sortable></Column>
            <Column
              field="department.name"
              header="Department"
              body={(rowData) => rowData.department?.name ?? "No Department"}
            />
            <Column
              field="subdepartment.name"
              header="SubDepartment"
              body={(rowData) =>
                rowData.subdepartment?.name ?? "No Subdepartment"
              }
            />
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
        )}
      </div>
    </div>
  );
}
