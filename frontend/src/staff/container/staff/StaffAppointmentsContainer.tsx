"use client";
import React, { useState } from "react";
import { useGetStaffAppointmentsPending } from "@/appointments/hooks/useGetStaffAppointmentsPending";
import ListAppointmentPending from "@/staff/components/ListAppointmentPending";
import { Appointment } from "@/domain/entities/Appointments";
import AppointmentDetail from "@/staff/components/AppointmentDetails";

const AppointmentsPage: React.FC = () => {
  const { appointments, loading, error, refreshAppointments } =
    useGetStaffAppointmentsPending();
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  console.log("AppointmentsPage", appointments, loading, error);
  const handleSelectAppointment = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
  };

  return (
    <div className="grid">
      <div className="">
        <ListAppointmentPending
          appointments={appointments}
          loading={loading}
          selectedAppointmentId={selectedAppointment?.id ?? null}
          onSelectAppointment={handleSelectAppointment}
          onRefresh={refreshAppointments}
        />
      </div>
      <div className="col-12 md:col-8 lg:col-9 p-3">
        {selectedAppointment ? (
          <AppointmentDetail
            appointment={selectedAppointment}
            onStatusChange={(status) => {
              // Aquí iría la lógica para cambiar el estado de la cita
              console.log(
                `Changing appointment ${selectedAppointment.id} status to ${status}`
              );
              // Después de cambiar el estado, actualizar las citas
              refreshAppointments();
            }}
          />
        ) : (
          <div className="flex align-items-center justify-content-center h-full">
            <div className="text-center">
              <i className="pi pi-calendar text-4xl mb-3 text-primary"></i>
              <h2>Selecciona una cita</h2>
              <p className="text-600">
                Haz clic en una cita pendiente para ver sus detalles
              </p>
            </div>
          </div>
        )}
        {error && (
          <div className="p-message p-message-error">
            <i className="pi pi-times-circle p-message-icon"></i>
            <span className="p-message-text">{error}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentsPage;
