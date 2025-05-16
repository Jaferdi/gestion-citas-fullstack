import React from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Divider } from "primereact/divider";
import { Appointment } from "@/domain/entities/Appointments";

interface AppointmentDetailProps {
  appointment: Appointment;
  onStatusChange: (
    status: "pending" | "in_progress" | "completed" | "declined"
  ) => void;
}

const AppointmentDetail: React.FC<AppointmentDetailProps> = ({
  appointment,
  onStatusChange,
}) => {
  return (
    <Card className="h-full">
      <div className="flex flex-column h-full">
        <div className="flex justify-content-between align-items-center mb-4">
          <h2 className="m-0 text-xl">{appointment.procedure.name}</h2>
          <div className="flex gap-2">
            <Button
              label="Iniciar"
              icon="pi pi-play"
              className="p-button-success"
              onClick={() => onStatusChange("in_progress")}
            />
            <Button
              label="Completar"
              icon="pi pi-check"
              className="p-button-primary"
              onClick={() => onStatusChange("completed")}
            />
            <Button
              label="Cancelar"
              icon="pi pi-times"
              className="p-button-danger"
              onClick={() => onStatusChange("declined")}
            />
          </div>
        </div>

        <div className="grid">
          <div className="col-12 md:col-6">
            <h3>Información de la cita</h3>
            <div className="field mb-3">
              <label className="block font-medium mb-1">Fecha y hora</label>
              <div></div>
            </div>
            <div className="field mb-3">
              <label className="block font-medium mb-1">Código</label>
              <div>{appointment.code}</div>
            </div>
            <div className="field mb-3">
              <label className="block font-medium mb-1">Estado</label>
              <div>
                {appointment.status === "pending"
                  ? "Pendiente"
                  : appointment.status === "in_progress"
                    ? "En progreso"
                    : appointment.status === "completed"
                      ? "Completada"
                      : "Cancelada"}
              </div>
            </div>
            <div className="field mb-3">
              <label className="block font-medium mb-1">Descripción</label>
              <div>{appointment.description || "Sin descripción"}</div>
            </div>
          </div>

          <div className="col-12 md:col-6">
            <h3>Información del usuario</h3>
            <div className="field mb-3">
              <label className="block font-medium mb-1">Nombre</label>
              <div>{appointment.user.name}</div>
            </div>
            <div className="field mb-3">
              <label className="block font-medium mb-1">Email</label>
              <div>{appointment.user.email}</div>
            </div>

            <Divider />

            <h3>Ubicación</h3>
            <div className="field mb-3">
              <label className="block font-medium mb-1">Departamento</label>
              <div>{appointment.department?.name}</div>
            </div>
            <div className="field mb-3">
              <label className="block font-medium mb-1">Subdepartamento</label>
              <div>{appointment.subdepartment?.name}</div>
            </div>
            <div className="field mb-3">
              <label className="block font-medium mb-1">Sala</label>
              <div>{appointment.room?.name}</div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AppointmentDetail;
