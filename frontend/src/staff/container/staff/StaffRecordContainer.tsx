"use client";
import React, { useState } from "react";
import { useGetAppointmentsByStaffId } from "@/appointments/hooks/UseGetAppointmentsByStaffId";
import { useConfirmCancelAppointment } from "@/shared/hooks/useConfirmCancelAppointment";
import { useChangeAppointmentStatus } from "@/appointments/hooks/useChangeStatus";
import StaffRecordAppointments from "@/staff/components/staff/StaffRecordAppointments";
import { Appointment } from "@/domain/entities/Appointments";

const StaffRecordContainer = () => {
  const [detailsDialogVisible, setDetailsDialogVisible] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

  const { changeAppointmentStatus } = useChangeAppointmentStatus();
  const { appointments, loading, error, refreshAppointments } =
    useGetAppointmentsByStaffId();

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleViewDetails = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setDetailsDialogVisible(true);
  };

  const cancelAppointment = async (id: string | number) => {
    await changeAppointmentStatus(Number(id), "declined");
    await refreshAppointments();
  };

  const { confirmCancel } = useConfirmCancelAppointment(
    cancelAppointment,
    async () => {
      refreshAppointments();
    },
    "The appointment has been successfully cancelled."
  );

  return (
    <StaffRecordAppointments
      appointments={appointments}
      loading={loading}
      error={error}
      onViewDetails={handleViewDetails}
      onCancelAppointment={confirmCancel}
      formatDate={formatDate}
    />
  );
};

export default StaffRecordContainer;
