"use client";
import React, { useState } from "react";
import { useGetStaffAppointmentsPending } from "@/appointments/hooks/useGetStaffAppointmentsPending";
import ListAppointmentPending from "@/staff/components/staff/ListAppointmentPending";
import AppointmentDetail from "@/staff/components/staff/AppointmentDetails";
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
    <div className="flex flex-col md:flex-row h-[90vh] bg-gray-50">
      <div className="w-full md:w-1/4 lg:w-1/5 h-[35vh] md:h-[90vh] border-b md:border-r border-gray-200 overflow-y-auto">
        <div
          id="list-appointment"
          className="p-0 h-full flex flex-col items-center"
        >
          <ListAppointmentPending
            appointments={appointments}
            loading={loading}
            onSelectAppointment={handleSelectAppointment}
          />
        </div>
      </div>
      <div className="w-full md:w-3/4 lg:w-4/5 h-[55vh] md:h-[90vh] p-3 overflow-y-auto flex items-center justify-center">
        <div className="w-full max-w-2xl">
          {selectedAppointment ? (
            <AppointmentDetail
              appointment={selectedAppointment}
              onStatusChange={handleStatusChange}
            />
          ) : (
            <Card
              id="detail-appointment"
              title="Gestión de Citas"
              subTitle="Selecciona una cita de la lista para ver sus detalles"
              className="text-center shadow-md"
            >
              <div className="py-4">
                <i className="pi pi-calendar text-4xl text-blue-500 mb-2 block"></i>
                <p className="text-gray-600 text-sm">
                  Click on a pending appointment from the list to view its
                  details and manage it
                </p>
              </div>
            </Card>
          )}

          {error && (
            <div className="mt-3">
              <Card className="bg-red-50 border-l-4 border-red-500 shadow-md">
                <div className="flex items-center text-red-700 text-sm">
                  <i className="pi pi-times-circle mr-2"></i>
                  <span>Error: {error}</span>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
