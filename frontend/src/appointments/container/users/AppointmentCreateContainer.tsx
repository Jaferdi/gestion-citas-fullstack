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
import { useAvailableStaffTimeSlots } from "@/appointments/hooks/useAvailableStaffTimeSlots";
import { useRouter } from "next/navigation";

export default function AppointmentsCreateContainer() {
  const router = useRouter();

  // Estado de usuario y autenticación
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Estados para entidades seleccionadas
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department | null>(null);
  const [selectedSubDepartment, setSelectedSubDepartment] =
    useState<SubDepartment | null>(null);
  const [selectedProcedure, setSelectedProcedure] = useState<Procedures | null>(
    null
  );
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null
  );
  const [selectedOffice, setSelectedOffice] = useState<Office | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<any | null>(null);

  // Estados para las listas de opciones
  const [departments, setDepartments] = useState<Department[]>([]);
  const [subDepartments, setSubDepartments] = useState<SubDepartment[]>([]);
  const [procedures, setProcedures] = useState<Procedures[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [offices, setOffices] = useState<Office[]>([]);
  const [room, setRoom] = useState<Room[]>([]);

  // Estado para el botón de tipo de cita
  const [checked, setChecked] = useState(false);

  // Estados para la selección de horario
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [selectedStaffId, setSelectedStaffId] = useState<number | null>(null);

  // Hooks
  const { fetchDepartments } = useGetAllDepartments();
  const { fetchLocations } = useGetLocationsById(selectedDepartment?.id ?? 0);
  const {
    staffAvailability,
    loading: loadingStaffAvailability,
    error: staffAvailabilityError,
    fetchAvailableStaff,
  } = useAvailableStaffTimeSlots();

  // Estado de la entidad principal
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

  // Obtener datos del usuario desde el token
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
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      console.error("Error extracting user data from token:", err);
    } finally {
      setLoading(false);
    }
  };

  // Cargar departamentos iniciales
  const loadDepartments = async () => {
    try {
      const departments = await fetchDepartments();
      setDepartments(departments);
      console.log("Departments:", departments);
    } catch (error) {
      console.error("Error loading departments:", error);
      setError("Error al cargar departamentos");
    }
  };

  // Cargar ubicaciones basadas en el departamento seleccionado
  const loadLocations = async () => {
    if (!selectedDepartment?.id) return;

    try {
      const locations = await fetchLocations();
      setLocations(locations);
    } catch (error) {
      console.error("Error loading locations:", error);
      setError("Error al cargar ubicaciones");
    }
  };

  // Manejar cambios en los campos del formulario
  const handleUnifiedChange = (e: any) => {
    const fieldName = e.target?.id ?? e.target?.name;

    // Manejo de departamento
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
      setSelectedRoom(null);
      setSelectedStaff(null);
      setSelectedTimeSlot(null);
      setSubDepartments([]);
      setOffices([]);
      setRoom([]);
      if (dept && dept.subdepartments && dept.subdepartments.length > 0) {
        setSubDepartments(dept.subdepartments);
      }
    }
    // Manejo de subdepartamento
    else if (fieldName === "subdepartment") {
      const subDept = e.value;
      setSelectedSubDepartment(subDept);
      setNewEntity({
        ...newEntity,
        subdepartment: subDept?.id ?? 0,
      });

      // Cargar procedimientos si existen
      if (subDept && subDept.procedures && subDept.procedures.length > 0) {
        setProcedures(subDept.procedures);
      } else {
        setProcedures([]);
      }
      setSelectedProcedure(null);
    }
    // Manejo de procedimientos
    else if (fieldName === "procedures") {
      const proc = e.value;
      setSelectedProcedure(proc);
      setNewEntity({
        ...newEntity,
        procedure: proc?.id ?? 0,
      });
    }
    // Manejo de ubicación
    else if (fieldName === "location") {
      const selectedLoc = e.value;
      setSelectedLocation(selectedLoc);
      setSelectedOffice(null);
      setSelectedRoom(null);
      setSelectedStaff(null);
      setSelectedTimeSlot(null);

      // Cargar oficinas si existen
      if (
        selectedLoc &&
        selectedLoc.offices &&
        selectedLoc.offices.length > 0
      ) {
        setOffices(selectedLoc.offices);
      } else {
        setOffices([]);
      }
      setRoom([]);
    }
    // Manejo de oficina
    else if (fieldName === "office") {
      const office = e.value;
      setSelectedOffice(office);
      setSelectedRoom(null);
      setSelectedStaff(null);
      setSelectedTimeSlot(null);

      // Cargar salas si existen
      if (office && office.room) {
        setRoom(office.room);
      } else {
        setRoom([]);
      }
    }
    // Manejo de sala
    else if (fieldName === "room") {
      const selectedRoom = e.value;
      setSelectedRoom(selectedRoom);
      setSelectedStaff(null);
      setSelectedTimeSlot(null);

      const roomId = selectedRoom?.id ? Number(selectedRoom.id) : undefined;

      setNewEntity({
        ...newEntity,
        room: roomId,
      });

      // Si hay sala y fecha, cargar disponibilidad de personal
      if (roomId && newEntity.date) {
        fetchAvailableStaff(newEntity.date, roomId);
      }
    }
    // Manejo de tipo de cita
    else if (fieldName === "isCita") {
      const isChecked = e.checked;
      setChecked(isChecked);
      setNewEntity({
        ...newEntity,
        isCita: isChecked,
      });
    }
    // Manejo de descripción
    else if (e.target && fieldName === "description") {
      setNewEntity({
        ...newEntity,
        description: e.target.value,
      });
    }
    // Manejo de fecha
    else if (fieldName === "date") {
      const selectedDate = e.value;
      setNewEntity({
        ...newEntity,
        date: selectedDate,
      });
      setSelectedTimeSlot(null);
      setSelectedStaffId(null);
      if (newEntity.room) {
        fetchAvailableStaff(selectedDate, newEntity.room);
      }
    }
  };
  const handleStaffAndTimeSelect = (time: string, staffId: number) => {
    setSelectedStaffId(staffId);
    setSelectedTimeSlot(time);

    // Actualizar la fecha con la hora seleccionada
    const [hours, minutes] = time.split(":").map(Number);
    const appointmentDate = new Date(newEntity.date);
    appointmentDate.setHours(hours, minutes, 0, 0);

    const selectedStaffMember = staffAvailability.find(
      (staff) => Number(staff.id) === staffId
    );
    if (selectedStaffMember) {
      setSelectedStaff(selectedStaffMember);
    }
    setNewEntity({
      ...newEntity,
      date: appointmentDate,
      staff: staffId,
    });
  };

  // Actualiza el handleSaveAppointment para permitir guardar citas remotas con fecha/hora

  const handleSaveAppointment = async () => {
    try {
      const userId = userData?.id ?? userData?.sub;

      if (
        !newEntity.department ||
        !newEntity.subdepartment ||
        !newEntity.procedure
      ) {
        setError(
          "Por favor complete los campos básicos (departamento, subdepartamento y procedimiento)"
        );
        return;
      }

      // Validaciones específicas para citas presenciales
      if (newEntity.isCita) {
        if (!selectedTimeSlot) {
          setError(
            "Para una cita presencial, debe seleccionar un horario disponible"
          );
          return;
        }

        if (!newEntity.room) {
          setError("Para una cita presencial, debe seleccionar una sala");
          return;
        }

        if (!newEntity.staff) {
          setError("Para una cita presencial, debe seleccionar un profesional");
          return;
        }
      } else {
        // Para citas remotas, necesitamos al menos una fecha y hora
        if (!newEntity.date) {
          setError("Debe seleccionar una fecha y hora para la cita remota");
          return;
        }
      }

      // Descripción siempre requerida
      if (!newEntity.description) {
        setError("Por favor, añada una descripción");
        return;
      }

      const appointmentDate = newEntity.date || new Date();
      const cleanedEntity: any = {
        id: "",
        description: newEntity.description,
        user: userId ? Number(userId) : 0,
        department: Number(newEntity.department),
        subdepartment: Number(newEntity.subdepartment),
        procedure: Number(newEntity.procedure),
        date: appointmentDate,
        isCita: newEntity.isCita,
        ...(newEntity.isCita && {
          room: newEntity.room ? Number(newEntity.room) : undefined,
          staff: newEntity.staff ? Number(newEntity.staff) : undefined,
        }),
      };

      console.log("Saving appointment:", cleanedEntity);
      await addAppointment(cleanedEntity);
      setError(null);

      setTimeout(() => {
        router.push("/users/appointments/consult");
      }, 2000);
    } catch (error) {
      console.error("Error saving appointment:", error);
      setError("Error al guardar la cita");
    }
  };

  // Efectos
  useEffect(() => {
    getUserDataFromToken();
    loadDepartments();
  }, []);

  useEffect(() => {
    loadLocations();
  }, [selectedDepartment]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <ProgressSpinner
          style={{ width: "50px", height: "50px" }}
          strokeWidth="8"
          fill="var(--surface-ground)"
          animationDuration=".5s"
        />
      </div>
    );
  }
  // Renderizar el formulario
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
      staffLoading={loadingStaffAvailability}
      staffError={staffAvailabilityError}
      staffAvailability={staffAvailability}
      selectedTimeSlot={selectedTimeSlot}
      onSelectTime={handleStaffAndTimeSelect}
      errors={{}}
    />
  );
}
