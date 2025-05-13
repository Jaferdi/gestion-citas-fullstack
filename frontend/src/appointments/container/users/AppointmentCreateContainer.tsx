"use client";
import React, { useState, useEffect } from "react";
import SteppedAppointmentForm from "@/appointments/components/SteppedAppointmentForm";
import { useGetAllDepartments } from "@/deparments/hooks/useGetAllDepartments";
import { useGetLocationsById } from "@/deparments/hooks/useGetLocationsById";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Location } from "@/domain/entities/LocationEntity";
import { Office } from "@/domain/entities/OfficesEntity";
import { ProgressSpinner } from "primereact/progressspinner";
import { useEntityActions } from "@/utils/useEntityActions";
import { useAddAppointment } from "@/appointments/hooks/UseAddAppointments";
import { Appointment } from "@/domain/entities/Appointments";
import { UserData } from "@/domain/entities/UserData";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { Room } from "@/domain/entities/RoomEntity";
import { Staff } from "@/domain/entities/StaffEntity";
import { useAvailableStaff } from "@/appointments/hooks/useAvailableStaffTimeSlots";

export default function AppointmentsCreateContainer() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [subDepartments, setSubDepartments] = useState<SubDepartment[]>([]);
  const [procedures, setProcedures] = useState<Procedures[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [offices, setOffices] = useState<Office[]>([]);
  const [room, setRoom] = useState<Room[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>();
  const [selectedProcedure, setSelectedProcedure] =
    useState<Procedures | null>();
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department | null>();
  const [selectedSubDepartment, setSelectedSubDepartment] =
    useState<SubDepartment | null>();
  const [selectedOffice, setSelectedOffice] = useState<Office | null>();
  const { fetchDepartments } = useGetAllDepartments();
  const { fetchLocations } = useGetLocationsById(selectedDepartment?.id ?? 0);
  const [checked, setChecked] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const {
    fetchAvailableStaff,
    loading: loadingStaff,
    error: staffError,
  } = useAvailableStaff();
  const initialAppointment: Appointment = {
    id: "",
    description: "",
    user: 0,
    department: 0,
    subdepartment: 0,
    procedure: 0,
    date: new Date(),
    isCita: false,
    room: 0,
  };
  const { addAppointment } = useAddAppointment();
  const { newEntity, setNewEntity } = useEntityActions<Appointment>(
    addAppointment,
    () => Promise.resolve(),
    () => Promise.resolve(),
    initialAppointment
  );

  const getUserDataFromToken = () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("accessToken");

      if (!token) {
        throw new Error("No authentication token found");
      }
      const payload = token.split(".")[1];
      const decodedData = JSON.parse(atob(payload));
      setUserData(decodedData);
      console.log("User data extracted from token:", decodedData.id);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      console.error("Error extracting user data from token:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadDepartments = async () => {
    try {
      const departments = await fetchDepartments();
      setDepartments(departments);
    } catch (error) {
      console.error("Error loading departments:", error);
    }
  };
  const loadLocations = async () => {
    try {
      const locations = await fetchLocations();
      setLocations(locations);
    } catch (error) {
      console.error("Error loading locations:", error);
    }
  };

  const handleUnifiedChange = (e: any) => {
    const fieldName = e.target?.id ?? e.target?.name;

    if (fieldName === "department") {
      const dept = e.value;
      setSelectedDepartment(dept);
      setNewEntity({
        ...newEntity,
        department: dept?.id ?? 0,
      });
      setSelectedSubDepartment(null);
      setSelectedLocation(null);
      setSelectedOffice(null);
      setSubDepartments([]);
      setOffices([]);
      if (dept && dept.subdepartments && dept.subdepartments.length > 0) {
        setSubDepartments(dept.subdepartments);
      }
    } else if (fieldName === "subdepartment") {
      const subDept = e.value;
      setSelectedSubDepartment(subDept);
      setNewEntity({
        ...newEntity,
        subdepartment: subDept?.id || 0,
      });

      if (subDept && subDept.procedures && subDept.procedures.length > 0) {
        setProcedures(subDept.procedures);
      } else {
        setProcedures([]);
      }
      setSelectedProcedure(null);
    } else if (fieldName === "procedures") {
      const proc = e.value;
      setSelectedProcedure(proc);
      setNewEntity({
        ...newEntity,
        procedure: proc?.id ?? 0,
      });
    } else if (fieldName === "location") {
      const selectedLoc = e.value;
      setSelectedLocation(selectedLoc);
      setSelectedOffice(null);

      if (
        selectedLoc &&
        selectedLoc.offices &&
        selectedLoc.offices.length > 0
      ) {
        setOffices(selectedLoc.offices);
      } else {
        setOffices([]);
      }
    } else if (fieldName === "office") {
      const office = e.value;
      setSelectedOffice(office);

      if (office && office.room) {
        setRoom(office.room);
      } else {
        setRoom([]);
      }
    } else if (fieldName === "room") {
      const selectedRoom = e.value;
      setSelectedRoom(selectedRoom);
      const roomId = selectedRoom?.id ? Number(selectedRoom.id) : undefined;

      setNewEntity({
        ...newEntity,
        room: roomId,
      });

      if (roomId && newEntity.date) {
        assignAvailableStaff(roomId);
      }
    } else if (fieldName === "isCita") {
      const isChecked = e.checked;
      setChecked(isChecked);
      setNewEntity({
        ...newEntity,
        isCita: isChecked,
      });
    }

    if (e.target && fieldName === "description") {
      setNewEntity({
        ...newEntity,
        description: e.target.value,
      });
      return;
    }
  };
  const assignAvailableStaff = async (roomId: number) => {
    if (!newEntity.date) return;
    const hours = newEntity.date.getHours();
    const minutes = newEntity.date.getMinutes();
    const timeSlot = `${hours}:${minutes < 10 ? "0" + minutes : minutes}`;

    try {
      const staffList = await fetchAvailableStaff(
        newEntity.date,
        timeSlot,
        roomId
      );

      if (staffList && staffList.length > 0) {
        setSelectedStaff(staffList[0]);

        setNewEntity({
          ...newEntity,
          staff: staffList[0].id,
          room: roomId,
        });
      } else {
        setError("No hay personal disponible para esta sala y horario");
      }
    } catch (error) {
      console.error("Error al asignar personal:", error);
    }
  };
  const handleSaveAppointment = async () => {
    try {
      const userId = userData?.id ?? userData?.sub;
      const appointmentDate = newEntity.date || new Date();
      const cleanedEntity = {
        id: "",
        description: newEntity.description,
        user: userId ? Number(userId) : 0,
        department: Number(newEntity.department),
        subdepartment: Number(newEntity.subdepartment),
        procedure: Number(newEntity.procedure),
        date: appointmentDate,
        room: newEntity.room,
        isCita: newEntity.isCita,
        staff: newEntity.staff ? Number(newEntity.staff) : undefined,
      };
      console.log("Cleaned entity:", cleanedEntity);
      setNewEntity(cleanedEntity);
      await addAppointment(cleanedEntity);
    } catch (error) {
      console.error("Error saving appointment:", error);
    }
  };
  useEffect(() => {
    getUserDataFromToken();
    loadDepartments();
  }, []);

  useEffect(() => {
    loadLocations();
  }, [selectedDepartment]);

  if (loading) {
    return (
      <ProgressSpinner
        style={{ width: "50px", height: "50px" }}
        strokeWidth="8"
        fill="var(--surface-ground)"
        animationDuration=".5s"
      />
    );
  }

  return (
    <SteppedAppointmentForm
      users={userData}
      departments={departments}
      subdepartments={subDepartments}
      procedure={procedures}
      selectedDepartment={selectedDepartment}
      selectedSubDepartment={selectedSubDepartment}
      selectedProcedure={selectedProcedure}
      locations={locations}
      selectedLocation={selectedLocation}
      offices={offices}
      selectedOffice={selectedOffice}
      rooms={room}
      selectedRoom={selectedRoom}
      checked={checked}
      handleChange={handleUnifiedChange}
      handleSave={handleSaveAppointment}
      newEntity={newEntity}
      selectedStaff={selectedStaff}
      staffLoading={loadingStaff}
      staffError={staffError}
      errors={{}}
    />
  );
}
