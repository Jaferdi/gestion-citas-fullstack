"use client";
import React, { useState, useEffect, useMemo } from "react";
import ShowAppointments from "@/appointments/components/ShowAppointments";
import { useGetAppointmentsByUserId } from "@/appointments/hooks/UseGetAppointmentsByUserId";
import Swal from "sweetalert2";
import { useConfirmCancelAppointment } from "@/shared/hooks/useConfirmCancelAppointment";

const AppointmentsConsultContainer = () => {
  // Estados para búsqueda y filtrado
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Estados para paginación
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(6);

  // Estados para el diálogo de detalles
  const [detailsDialogVisible, setDetailsDialogVisible] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

  // Estados para edición de fecha
  const [newDate, setNewDate] = useState<Date | null>(null);
  const [isEditingDate, setIsEditingDate] = useState(false);

  // Obtenemos las citas del hook
  const {
    appointments,
    loading,
    error,
    refreshAppointments,
    updateAppointment,
  } = useGetAppointmentsByUserId();

  // Opciones de filtro para el estado
  const statusFilterOptions = [
    { label: "All Appointments", value: "all" },
    { label: "In-person Only", value: "in-person" },
    { label: "Remote Only", value: "remote" },
  ];

  // Filtramos las citas según los criterios de búsqueda y filtro
  const filteredAppointments = useMemo(() => {
    return appointments
      .filter((app) =>
        searchTerm
          ? app.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.procedure?.title
              ?.toLowerCase()
              .includes(searchTerm.toLowerCase()) ||
            app.department?.name
              ?.toLowerCase()
              .includes(searchTerm.toLowerCase()) ||
            app.id?.toString().includes(searchTerm)
          : true
      )
      .filter((app) =>
        selectedFilter === "in-person"
          ? app.isCita
          : selectedFilter === "remote"
          ? !app.isCita
          : true
      );
  }, [appointments, searchTerm, selectedFilter]);

  // Calculamos las citas paginadas
  const paginatedAppointments = useMemo(() => {
    return filteredAppointments.slice(first, first + rows);
  }, [filteredAppointments, first, rows]);

  // Formateador de fechas
  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Manejo de cambio de página
  const handlePageChange = (event: any) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  // Ver detalles de una cita
  const handleViewDetails = (appointment: any) => {
    setSelectedAppointment(appointment);
    setNewDate(new Date(appointment.date));
    setIsEditingDate(false);
    setDetailsDialogVisible(true);
  };

  const cancelAppointment = async (id: string | number) => {
    // Lógica para cancelar la cita en el backend
    // await appointmentsService.cancel(id);
  };

  // Cancelar una cita usando SweetAlert2
  const { confirmCancel } = useConfirmCancelAppointment(
    cancelAppointment,
    refreshAppointments,
    "Your appointment has been successfully cancelled."
  );

  // Alternar modo de edición de fecha
  const toggleEditDate = () => {
    setIsEditingDate(!isEditingDate);
  };

  // Guardar edición de fecha
  const handleSaveEdit = async () => {
    if (selectedAppointment && newDate) {
      try {
        await updateAppointment(selectedAppointment.id, { date: newDate });
        setIsEditingDate(false);
        await refreshAppointments();

        // Mensaje de éxito con SweetAlert2
        Swal.fire({
          title: "Success!",
          text: "Appointment date updated successfully",
          icon: "success",
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        // Mensaje de error con SweetAlert2
        Swal.fire({
          title: "Error!",
          text: "Failed to update appointment date",
          icon: "error",
        });
      }
    }
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <ShowAppointments
          appointments={filteredAppointments}
          paginatedAppointments={paginatedAppointments}
          loading={loading}
          error={error}
          onViewDetails={handleViewDetails}
          onCancelAppointment={confirmCancel}
          onSearch={setSearchTerm}
          onRefresh={refreshAppointments}
          selectedFilter={selectedFilter}
          statusFilterOptions={statusFilterOptions}
          formatDate={formatDate}
          first={first}
          rows={rows}
          onFilterByStatus={setSelectedFilter}
          onPageChange={handlePageChange}
          detailsDialogVisible={detailsDialogVisible}
          setDetailsDialogVisible={setDetailsDialogVisible}
          selectedAppointment={selectedAppointment}
          newDate={newDate}
          setNewDate={setNewDate}
          isEditingDate={isEditingDate}
          toggleEditDate={toggleEditDate}
          handleSaveEdit={handleSaveEdit}
        />
      </div>
    </div>
  );
};

export default AppointmentsConsultContainer;