"use client";
import React, { useState, useMemo } from "react";
import ShowAppointments from "@/appointments/components/ShowAppointments";
import { useGetAppointmentsByUserId } from "@/appointments/hooks/UseGetAppointmentsByUserId";
import Swal from "sweetalert2";
import { useConfirmCancelAppointment } from "@/shared/hooks/useConfirmCancelAppointment";
import { useUpdateAppointment } from "@/appointments/hooks/useUpdateAppointment";
import { useAvailableStaffTimeSlots } from "@/appointments/hooks/useAvailableStaffTimeSlots";
import { Appointment } from "@/domain/entities/Appointments";
import { useChangeAppointmentStatus } from "@/appointments/hooks/useChangeStatus";
import { Department } from "@/domain/entities/DepartmentEntity";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { useDeleteAppointment } from "@/appointments/hooks/useDeleteAppointmentAndAttachment";

const AppointmentsConsultContainer = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(6);

  const [detailsDialogVisible, setDetailsDialogVisible] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

  const [newDate, setNewDate] = useState<Date | null>(null);
  const [isEditingDate, setIsEditingDate] = useState(false);

  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [selectedStaffId, setSelectedStaffId] = useState<number | null>(null);

  const { changeAppointmentStatus } = useChangeAppointmentStatus();
  const { appointments, loading, error, refreshAppointments } =
    useGetAppointmentsByUserId();

  const { updateAppointment } = useUpdateAppointment();
  const { deleteAttachment } = useDeleteAppointment();
  const { staffAvailability, fetchAvailableStaff } =
    useAvailableStaffTimeSlots();

  const statusFilterOptions = [
    { label: "All Appointments", value: "all" },
    { label: "In-person Only", value: "in-person" },
    { label: "Remote Only", value: "remote" },
    { label: "Calendar", value: "calendar" },
  ];

  const [isUploadingAttachment, setIsUploadingAttachment] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const filteredAppointments = useMemo(() => {
    if (selectedFilter === "calendar") {
      return appointments;
    }
    return appointments
      .filter((app) =>
        searchTerm
          ? (app.description
              ?.toLowerCase()
              .includes(searchTerm.toLowerCase()) ??
            (typeof app.procedure === "object"
              ? (app.procedure as Procedures).title
                  ?.toLowerCase()
                  .includes(searchTerm.toLowerCase())
              : app.procedure
                  ?.toString()
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())) ??
            ((app.department &&
            typeof app.department === "object" &&
            "name" in app.department
              ? (app.department as Department).name
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())
              : app.department?.toString().includes(searchTerm)) ||
              app.id?.toString().includes(searchTerm)))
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

  const paginatedAppointments = useMemo(() => {
    if (selectedFilter === "calendar") {
      return [];
    }
    return filteredAppointments.slice(first, first + rows);
  }, [filteredAppointments, first, rows, selectedFilter]);

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handlePageChange = (event: any) => {
    setFirst(event.first);
    setRows(event.rows);
  };

  const handleViewDetails = (appointment: any) => {
    setSelectedAppointment(appointment);
    setNewDate(new Date(appointment.date));
    setIsEditingDate(false);
    setDetailsDialogVisible(true);
  };

  const toggleAttachmentUpload = () => {
    setIsUploadingAttachment(!isUploadingAttachment);
    if (isUploadingAttachment) {
      setSelectedFiles([]);
    }
  };

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles(files);
  };

  const cancelAppointment = async (id: string | number) => {
    await changeAppointmentStatus(Number(id), "declined");
  };

  const { confirmCancel } = useConfirmCancelAppointment(
    cancelAppointment,
    async () => {
      refreshAppointments();
    },
    "Your appointment has been successfully cancelled."
  );

  const toggleEditDate = () => {
    const newEditingState = !isEditingDate;
    setIsEditingDate(newEditingState);
    if (newEditingState && selectedAppointment && newDate) {
      loadStaffAvailability(newDate, selectedAppointment.room?.id);
    }
  };

  const loadStaffAvailability = async (
    date: Date,
    roomId?: number | string
  ) => {
    if (!date) return;
    try {
      if (selectedAppointment.isCita && roomId) {
        await fetchAvailableStaff(date, Number(roomId));
      }
    } catch (error) {
      console.error("Error loading staff availability:", error);
      Swal.fire({
        title: "Error",
        text: "Could not load staff availability. Please try again.",
        icon: "error",
      });
    }
  };
  const handleStaffAndTimeSelect = (time: string, staffId: number) => {
    setSelectedTimeSlot(time);
    setSelectedStaffId(staffId);
    if (newDate) {
      const [hours, minutes] = time.split(":").map(Number);
      const updatedDate = new Date(newDate);
      updatedDate.setHours(hours, minutes, 0, 0);
      setNewDate(updatedDate);
    }
  };
  const handleDeleteAttachment = async (fileName: string) => {
    try {
      await deleteAttachment(fileName, selectedAppointment.id);
      setDetailsDialogVisible(false);
      refreshAppointments();
    } catch (error) {
      console.error("Error deleting attachment:", error);
    }
  };

  const handleSaveEdit = async () => {
    if (!selectedAppointment || !newDate) return;
    try {
      const appointmentToUpdate = {
        id: selectedAppointment.id,
        staff: selectedStaffId,
        date: newDate,
      };
      if (selectedStaffId) {
        appointmentToUpdate.staff = selectedStaffId;
      }

      await updateAppointment(
        appointmentToUpdate as Appointment,
        selectedFiles
      );

      setIsEditingDate(false);
      setDetailsDialogVisible(false);
      await refreshAppointments();
    } catch (error) {
      console.error("Error updating appointment:", error);
    }
  };

  return (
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
      setNewDate={(date) => {
        setNewDate(date);
        if (date && selectedAppointment) {
          loadStaffAvailability(date, selectedAppointment.room?.id);
        }
      }}
      isEditingDate={isEditingDate}
      toggleEditDate={toggleEditDate}
      handleSaveEdit={handleSaveEdit}
      staffAvailability={staffAvailability}
      selectedTimeSlot={selectedTimeSlot}
      onSelectTime={handleStaffAndTimeSelect}
      isUploadingAttachment={isUploadingAttachment}
      toggleAttachmentUpload={toggleAttachmentUpload}
      onFilesSelected={handleFilesSelected}
      onDeleteAttachment={handleDeleteAttachment}
    />
  );
};

export default AppointmentsConsultContainer;
