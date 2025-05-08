"use client";
import React, { useState, useEffect } from "react";
import { useGetPaginatedAppointments } from "@/appointments/hooks/UseGetPaginatedAppointments";
import { useDeleteAppointment } from "@/appointments/hooks/UseDeleteAppointment";
import { useAddAppointment } from "@/appointments/hooks/UseAddAppointments";
import { useUpdateAppointment } from "@/appointments/hooks/UseUpdateAppointment";
import CustomButton from "@/shared/components/Button/Button";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import { Dialog } from "primereact/dialog";
import { useEntityActions } from "@/utils/useEntityActions";
import { Appointment } from "@/domain/entities/Appointments";
import { useGetUsers } from "@/users/hooks/UseGetUsers";
import { useGetStaff } from "@/staff/hooks/UseGetStaff";
import { useGetAllProcedures } from "@/procedures/hooks/UseGetAllProcedures";
import { useGetDepartment } from "@/deparments/hooks/UseGetDepartments";
import { useGetSubDepartment } from "@/subdepartments/hooks/UseGetSubDepartments";
import { useGetAllRooms } from "@/room/hooks/useGetRooms";
import Card from "@/shared/components/Card/Card";
import GenericDataTable from "@/shared/components/DataTable/GenericDataTable";
import { DropdownChangeEvent } from "primereact/dropdown";
import { useSearch } from "@/shared/hooks/UseSearch";
import { useConfirmDelete } from "@/shared/hooks/useConfirmDelete";
import FormActions from "@/shared/components/FormActions/FormActions";
import AppointmentForm from "@/appointments/components/AppointmentForm";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import { Staff } from "@/domain/entities/StaffEntity";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Room } from "@/domain/entities/RoomEntity";

export default function AppointmentsContainer() {
  const { fetchAppointments, appointmentList, loading, total } =
    useGetPaginatedAppointments();
  const { deleteAppointment } = useDeleteAppointment();
  const { addAppointment } = useAddAppointment();
  const { updateAppointment } = useUpdateAppointment();

  // Fetch related data
  const { fetchUsers } = useGetUsers();
  const { fetchStaff } = useGetStaff();
  const { fetchProcedures } = useGetAllProcedures();
  const { fetchDepartments } = useGetDepartment();
  const { fetchSubDepartments } = useGetSubDepartment();
  const { fetchRooms } = useGetAllRooms();

  const initialAppointment: Appointment = {
    id: "",
    description: "",
    date: new Date(),
    status: "pending",
    code: "",
    isCita: true,
    user: 0,
    staff: 0,
    procedure: 0,
    department: 0,
    subdepartment: 0,
    room: 0,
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
  } = useEntityActions<Appointment>(
    addAppointment,
    deleteAppointment,
    updateAppointment,
    initialAppointment
  );

  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [userOptions, setUserOptions] = useState<UsersEntity[]>([]);
  const [staffOptions, setStaffOptions] = useState<Staff[]>([]);
  const [procedureOptions, setProcedureOptions] = useState<Procedures[]>([]);
  const [departmentsOptions, setDepartmentsOptions] = useState<Department[]>([]);
  const [subdepartmentOptions, setSubdepartmentOptions] = useState<SubDepartment[]>([]);
  const [roomOptions, setRoomOptions] = useState<Room[]>([]);
  const token = localStorage.getItem('accessToken');
if (token) {
  console.log(JSON.parse(atob(token.split('.')[1])));
}
  const loadAppointments = async (pageToLoad: number = 1) => {
    try {
      await fetchAppointments(pageToLoad, 10);
      setCurrentPage(pageToLoad);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  const loadRelatedData = async () => {
    try {
        const users = await fetchUsers();
        const staff = await fetchStaff();
        const procedures = await fetchProcedures();
        const depts = await fetchDepartments();
        const subdepts = await fetchSubDepartments();
        const rooms = await fetchRooms();
        
        setUserOptions(users);
        setStaffOptions(staff);
        setProcedureOptions(procedures);
        setDepartmentsOptions(depts);
        setSubdepartmentOptions(subdepts);
        setRoomOptions(rooms);
    } catch (error) {
      console.error("Error fetching related data:", error);
    }
  };

  useEffect(() => {
    loadAppointments(1);
    loadRelatedData();
  }, []);

  const { filteredItems, handleSearch } = useSearch<Appointment>(
    appointmentList,
    ["description", "code", "status"]
  );
  console.log("Filtered Items:", filteredItems);

  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    loadAppointments,
    "The appointment has been deleted."
  );

  const handleEdit = (appointment: Appointment) => {
    setVisible(true);
    setIsEditing(true);

    const appointmentDate = appointment.date ? new Date(appointment.date) : new Date();

    const formattedAppointment = {
      ...appointment,
      user:
        typeof appointment.user === "object" && appointment.user !== null
          ? Number(appointment.user.id)
          : appointment.user,
      staff:
        typeof appointment.staff === "object" && appointment.staff !== null
          ? (appointment.staff as { id: number }).id
          : appointment.staff,
      procedure:
        typeof appointment.procedure === "object" &&
        appointment.procedure !== null
          ? (appointment.procedure as { id: number }).id
          : appointment.procedure,
      department:
        typeof appointment.department === "object" &&
        appointment.department !== null
          ? (appointment.department as { id: number }).id
          : appointment.department,
      subdepartment:
        typeof appointment.subdepartment === "object" &&
        appointment.subdepartment !== null
          ? (appointment.subdepartment as { id: number }).id
          : appointment.subdepartment,
      room:
        typeof appointment.room === "object" && appointment.room !== null
          ? (appointment.room as { id: number }).id
          : appointment.room,
        date: appointmentDate
    };

    setNewEntity(formattedAppointment);
  };

  const handleCancelAction = (): void => {
    handleCancel();
  };

  const handleDropdownChange = (e: DropdownChangeEvent) => {
    const { id, value } = e.target;
    setNewEntity((prev) => ({
      ...prev,
      [id]: value,
    }));
    
    if (id === "department") {
      setNewEntity((prev) => ({
        ...prev,
        subdepartment: 0,
      }));
      const selectedDepartment = departmentsOptions.find((dep) => dep.id === value);
      setSubdepartmentOptions(selectedDepartment?.subdepartments || []);
      console.log("Selected department ID:", value);
    }
  };
  

  const appointmentColumns = [
    { field: "description", header: "Description" },
    {
      field: "date",
      header: "Date & Time",
      body: (rowData: Appointment) => {
        const date = new Date(rowData.date);
        return date.toLocaleString();
      },
    },
    { field: "status", header: "Status" },
    { field: "code", header: "Code" },
    {
      field: "isCita",
      header: "In-Person",
      body: (rowData: Appointment) => (rowData.isCita ? "Yes" : "No"),
    },
    {
      field: "user.name",
      header: "User",
      body: (rowData: Appointment) =>
        typeof rowData.user === "object" && rowData.user !== null
          ? `${(rowData.user as UsersEntity).firstname || ""} ${
              (rowData.user as UsersEntity).lastname || ""
            }`
          : "",
    },
    {
        field: "staff.name",
        header: "Staff",
        body: (rowData: Appointment) =>
          typeof rowData.staff === "object" && rowData.staff !== null
          ? (rowData.staff as Staff).name || ""
          : ""
      },
    {
      field: "procedure.name",
      header: "Procedure",
      body: (rowData: Appointment) =>
        typeof rowData.procedure === "object" && rowData.procedure !== null
          ? (rowData.procedure as Procedures).title || ""
          : "",
    },
    {
      field: "department.name",
      header: "Department",
      body: (rowData: Appointment) =>
        typeof rowData.department === "object" && rowData.department !== null
          ? (rowData.department as Department).name || ""
          : "",
    },
    {
      field: "subdepartment.name",
      header: "Subdepartment",
      body: (rowData: Appointment) =>
        typeof rowData.subdepartment === "object" &&
        rowData.subdepartment !== null
          ? (rowData.subdepartment as SubDepartment).name || ""
          : "",
    },
    {
      field: "room.name",
      header: "Room",
      body: (rowData: Appointment) =>
        typeof rowData.room === "object" && rowData.room !== null
          ? (rowData.room as Room).name || ""
          : "",
    },
    {
      field: "actions",
      header: "Actions",
      body: (rowData: Appointment) => (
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
          label="Add Appointment"
          icon="pi pi-plus"
          onClick={() => {
            setIsEditing(false);
            setVisible(true);
            setNewEntity(initialAppointment);
          }}
          className="py-3 px-6 rounded-lg text-white transition duration-300 bg-black"
        />
        <Dialog visible={visible} modal onHide={() => setVisible(false)}>
          <div className="max-w-md mx-auto">
            <Card
              title={isEditing ? "Edit Appointment" : "Add New Appointment"}
              className="p-6 shadow-lg"
            >
              <AppointmentForm
                newEntity={newEntity}
                handleChange={handleChange}
                handleDropdownChange={handleDropdownChange}
                errors={errors}
                userOptions={userOptions}
                staffOptions={staffOptions}
                procedureOptions={procedureOptions}
                departmentsOptions={departmentsOptions}
                subdepartmentOptions={subdepartmentOptions}
                roomOptions={roomOptions}
              />
              <div className="flex justify-end gap-4 mt-6">
                <FormActions
                  isEditing={isEditing}
                  onSave={handleSave}
                  onUpdate={handleUpdate}
                  onCancel={handleCancelAction}
                  closeModal={() => setVisible(false)}
                  reload={loadAppointments}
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
          columns={appointmentColumns}
          loading={loading}
          totalRecords={total}
          currentPage={currentPage}
          rowsPerPage={10}
          onPageChange={(page) => loadAppointments(page)}
          lazy={true}
          className="p-datatable-customers"
        />
      </div>
    </div>
  );
}
