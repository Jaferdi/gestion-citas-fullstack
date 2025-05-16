import React from "react";
import { Card } from "primereact/card";
import { DataView } from "primereact/dataview";
import { Tag } from "primereact/tag";
import { Appointment } from "@/domain/entities/Appointments";
import { ProgressSpinner } from "primereact/progressspinner";

interface ListAppointmentPendingProps {
  appointments: Appointment[];
  loading: boolean;
  onSelectAppointment: (appointment: Appointment) => void;
}

const ListAppointmentPending: React.FC<ListAppointmentPendingProps> = ({
  appointments,
  loading,
  onSelectAppointment,
}) => {
  const itemTemplate = (appointment: Appointment) => {
    return (
      <Card
        className="mb-2 cursor-pointer shadow-sm rounded-lg overflow-hidden border-none"
        onClick={() => onSelectAppointment(appointment)}
        pt={{
          body: { className: "p-0" },
          content: { className: "p-0" },
        }}
      >
        <div className="flex flex-col">
          <div className="p-3">
            <div className="flex justify-between items-center mb-2">
              <Tag
                value="Pending"
                severity="warning"
                className="bg-orange-500 text-white rounded-full px-3 py-1 font-medium text-xs"
              />
              <Tag
                value={appointment.isCita === true ? "In person" : "Remote"}
                severity={appointment.isCita === true ? "info" : "success"}
                className={`${
                  appointment.isCita === true ? "bg-green-500" : "bg-blue-500"
                } text-white rounded-full px-3 py-1 font-medium text-xs ml-2`}
              />
            </div>
            <div className="flex items-center mb-1">
              <i className="pi pi-calendar text-gray-500 mr-2 text-sm"></i>
              <span className="text-xs font-medium">
                {new Date(appointment.date).toLocaleString([], {
                  dateStyle: "short",
                  timeStyle: "short",
                })}
              </span>
            </div>
            {appointment.code && (
              <div className="text-xs text-gray-600">
                Code: <span className="font-medium">{appointment.code}</span>
              </div>
            )}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="pending-appointments-panel w-64">
      <div className="p-2 bg-primary text-white font-medium flex items-center">
        <i className="pi pi-calendar-plus mr-2 text-sm text-orange-500" />
        <span className="text-sm text-orange-500  ">Pending Appointments</span>
      </div>
      <div className="p-1 overflow-y-auto bg-gray-50 max-h-[calc(100vh-3rem)]">
        {loading ? (
          <div className="p-2 text-center">
            <ProgressSpinner className="w-6 h-6" />
            <p className="mt-1 text-xs">Loading...</p>
          </div>
        ) : appointments && appointments.length > 0 ? (
          <DataView
            value={appointments}
            itemTemplate={itemTemplate}
            emptyMessage="No pending appointments"
            pt={{
              grid: { className: "p-0" },
            }}
          />
        ) : (
          <div className="p-2 text-center text-gray-500">
            <i className="pi pi-calendar-times text-sm block" />
            <p className="text-xs">No pending appointments</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListAppointmentPending;
