"use client";
import React, { useState, useEffect } from "react";
import { useGetPaginatedAppointments } from "../hooks/UseGetPaginatedAppointments";
import { useDeleteAppointment } from "../hooks/UseDeleteAppointment";
import { useAddAppointment } from "../hooks/UseAddAppointments";
import { useUpdateAppointment } from "../hooks/UseUpdateAppointment";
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
import AppointmentForm from "../components/AppointmentForm";
import { UsersEntity } from "@/domain/entities/UsersEntity";

export default function AppointmentsContainer() {
  const { fetchAppointments, appointmentList, loading, total } = useGetPaginatedAppointments();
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
    errors
  } = useEntityActions<Appointment>(
    addAppointment,
    deleteAppointment,
    updateAppointment,
    initialAppointment
  );
  
  const [visible, setVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  
  // State for related entity options
  const [userOptions, setUserOptions] = useState<Array<{ value: number; label: string }>>([]);
  const [staffOptions, setStaffOptions] = useState<Array<{ value: number; label: string }>>([]);
  const [procedureOptions, setProcedureOptions] = useState<Array<{ value: number; label: string }>>([]);
  const [departmentOptions, setDepartmentOptions] = useState<Array<{ value: number; label: string }>>([]);
  const [subdepartmentOptions, setSubdepartmentOptions] = useState<Array<{ value: number; label: string }>>([]);
  const [roomOptions, setRoomOptions] = useState<Array<{ value: number; label: string }>>([]);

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
      // Load users
      const users = await fetchUsers();
      setUserOptions(users.map(user => ({ value: user.id, label: `${user.firstName} ${user.lastName}` })));
      
      // Load staff
      const staff = await fetchStaff();
      setStaffOptions(staff.map(s => ({ value: s.id, label: `${s.firstName} ${s.lastName}` })));
      
      // Load procedures
      const procedures = await fetchProcedures();
      setProcedureOptions(procedures.map(proc => ({ value: proc.id, label: proc.name })));
      
      // Load departments
      const departments = await fetchDepartments();
      setDepartmentOptions(departments.map(dept => ({ value: dept.id, label: dept.name })));
      
      // Load subdepartments
      const subdepartments = await fetchSubDepartments();
      setSubdepartmentOptions(subdepartments.map(subdept => ({ value: subdept.id, label: subdept.name })));
      
      // Load rooms
      const rooms = await fetchRooms();
      setRoomOptions(rooms.map(room => ({ value: room.id, label: room.name })));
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
  
  const { confirmDelete } = useConfirmDelete(
    handleDelete,
    loadAppointments,
    "The appointment has been deleted."
  );

  const handleEdit = (appointment: Appointment) => {
    setVisible(true);
    setIsEditing(true);
    
    // Format the appointment data for the form
    const formattedAppointment = {
      ...appointment,
      user: typeof appointment.user === "object" ? appointment.user.id : appointment.user,
      staff: typeof appointment.staff === "object" ? appointment.staff?.id : appointment.staff,
      procedure: typeof appointment.procedure === "object" ? appointment.procedure.id : appointment.procedure,
      department: typeof appointment.department === "object" ? appointment.department.id : appointment.department,
      subdepartment: typeof appointment.subdepartment === "object" ? appointment.subdepartment.id : appointment.subdepartment,
      room: typeof appointment.room === "object" ? appointment.room.id : appointment.room,
    };
    
    setNewEntity(formattedAppointment);
  };
  
  const handleCancelAction = (): void => {
    handleCancel();
  };
  
  const handleDateChange = (date: Date) => {
    setNewEntity(prev => ({
      ...prev,
      date
    }));
  };
  
  const handleDropdownChange = (field: string, value: any) => {
    setNewEntity(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const appointmentColumns = [
    { field: "description", header: "Description" },
    { 
      field: "date", 
      header: "Date & Time",
      body: (rowData: Appointment) => {
        const date = new Date(rowData.date);
        return date.toLocaleString();
      }
    },
    { field: "status", header: "Status" },
    { field: "code", header: "Code" },
    { 
      field: "isCita", 
      header: "In-Person",
      body: (rowData: Appointment) => (rowData.isCita ? "Yes" : "No")
    },
    {
      field: "user.name",
      header: "User",
      body: (rowData: Appointment) =>
        typeof rowData.user === "object" && rowData.user !== null ? 
          `${(rowData.user as UsersEntity).firstname || ''} ${(rowData.user as UsersEntity).lastname || ''}` : "",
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
                handleDateChange={handleDateChange}
                handleDropdownChange={handleDropdownChange}
                errors={errors}
                userOptions={userOptions}
                staffOptions={staffOptions}
                procedureOptions={procedureOptions}
                departmentOptions={departmentOptions}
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