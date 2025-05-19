"use client";
import React, { useState } from "react";
import { useGetStaffAppointmentsPending } from "@/appointments/hooks/useGetStaffAppointmentsPending";
import ListAppointmentPending from "@/staff/components/ListAppointmentPending";
import AppointmentDetail from "@/staff/components/AppointmentDetails";
import { Appointment } from "@/domain/entities/Appointments";
import Card from "@/shared/components/Card/Card";
import { useChangeAppointmentStatus } from "@/appointments/hooks/useChangeStatus";
export default function StaffAppointmentsContainer() {
  const { appointments, loading, error, refreshAppointments } =
    useGetStaffAppointmentsPending();
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const { changeAppointmentStatus } = useChangeAppointmentStatus();

  const handleSelectAppointment = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
  };

  const handleStatusChange = async (status: Appointment["status"]) => {
    if (!selectedAppointment || !status) return;

    try {
      await changeAppointmentStatus(Number(selectedAppointment.id), status);

      switch (status) {
        case "completed":
          status = "completed";
          break;
        case "declined":
          status = "declined";
          break;
        default:
          status = "pending";
          break;
      }
      refreshAppointments();
      if (status !== "pending") {
        setSelectedAppointment(null);
      }
    } catch (error) {
      console.error("Error changing appointment status:", error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="border-r border-gray-200">
        <ListAppointmentPending
          appointments={appointments}
          loading={loading}
          onSelectAppointment={handleSelectAppointment}
        />
      </div>
      <div className="flex-1 p-6">
        {selectedAppointment ? (
          <AppointmentDetail
            appointment={selectedAppointment}
            onStatusChange={handleStatusChange}
          />
        ) : (
          <Card
            title="Gestión de Citas"
            subTitle="Selecciona una cita de la lista para ver sus detalles"
            className="text-center"
          >
            <div className="py-6">
              <i className="pi pi-calendar text-5xl text-blue-500 mb-4 block"></i>
              <p className="text-gray-600">
                Haz clic en una cita pendiente de la lista para ver sus detalles
                y gestionarla
              </p>
            </div>
          </Card>
        )}

        {error && (
          <div className="mt-4">
            <Card className="bg-red-50 border-l-4 border-red-500">
              <div className="flex items-center text-red-700">
                <i className="pi pi-times-circle mr-2 text-lg"></i>
                <span>Error: {error}</span>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
