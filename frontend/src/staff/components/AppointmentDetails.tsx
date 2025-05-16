import React from "react";
import Card from "@/shared/components/Card/Card";
import { InputText } from "primereact/inputtext";
import { Appointment } from "@/domain/entities/Appointments";
import CustomButton from "@/shared/components/Button/Button";
import { InputTextarea } from "primereact/inputtextarea";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Room } from "@/domain/entities/RoomEntity";
import { Office } from "@/domain/entities/OfficesEntity";

interface AppointmentDetailProps {
  appointment: Appointment;
  onStatusChange: (e: React.ChangeEvent<HTMLInputElement> | any) => void;
}

const AppointmentDetail: React.FC<AppointmentDetailProps> = ({
  appointment,
  onStatusChange,
}) => {
  const formatDateTime = (dateString: Date) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const actionButtons = (
    <div className="flex gap-4 justify-between items-center p-2">
      <CustomButton
        label="Complete"
        icon="pi pi-check"
        className="p-button-success rounded-lg bg-green-600 hover:bg-green-700 text-white border-none shadow-md transition-all duration-200 py-3 text-lg h-12"
        onClick={() => onStatusChange("completed")}
      />
      <CustomButton
        label="Cancel"
        icon="pi pi-times"
        className="p-button-danger rounded-lg bg-red-600 hover:bg-red-700 text-white border-none shadow-md transition-all duration-200 py-3 text-lg h-12"
        onClick={() => onStatusChange("declined")}
      />
    </div>
  );
  return (
    <Card
      title={
        typeof appointment.procedure === "object"
          ? (appointment.procedure as Procedures).title
          : "Appointment"
      }
      subTitle={`Code: ${appointment.code ?? "N/A"} - ${formatDateTime(appointment.date)}`}
      className="w-full max-w-full mx-auto px-6"
      footer={actionButtons}
    >
      <div className="space-y-8">
        {" "}
        <div className="field">
          <h3 className="text-lg font-medium mb-3 text-blue-600">
            Description
          </h3>
          <InputTextarea
            value={appointment.description || "No description"}
            className="w-full p-4 bg-gray-200 border border-gray-200 rounded-xl text-gray-700"
            rows={3}
          />
        </div>
        <div>
          <h3 className="text-lg font-medium mb-3 text-blue-600">
            User Information
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="field">
              <label htmlFor="user-name" className="block font-medium mb-2">
                Name
              </label>
              <InputText
                id="user-name"
                value={
                  typeof appointment.user === "object"
                    ? appointment.user?.firstname || ""
                    : ""
                }
                disabled
                className="w-full p-4 bg-gray-200 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
            <div className="field">
              <label htmlFor="user-email" className="block font-medium mb-2">
                Email
              </label>
              <InputText
                id="user-email"
                value={
                  typeof appointment.user === "object"
                    ? appointment.user?.email || ""
                    : ""
                }
                disabled
                className="w-full p-4 bg-gray-200 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-medium mb-3 text-blue-600">Location</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="field">
              <label htmlFor="department" className="block font-medium mb-2">
                Department
              </label>
              <InputText
                id="department"
                value={
                  typeof appointment.department === "object"
                    ? (appointment.department as Department).name || ""
                    : ""
                }
                disabled
                className="w-full p-4 bg-gray-200 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
            <div className="field">
              <label htmlFor="subdepartment" className="block font-medium mb-2">
                Subdepartment
              </label>
              <InputText
                id="subdepartment"
                value={
                  typeof appointment.subdepartment === "object"
                    ? (appointment.subdepartment as SubDepartment).name || ""
                    : ""
                }
                disabled
                className="w-full p-4 bg-gray-200 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
            <div className="field">
              <label htmlFor="location" className="block font-medium mb-2">
                Location
              </label>
              <InputText
                id="location"
                value={
                  typeof appointment.room === "object" &&
                  appointment.room !== null &&
                  typeof (appointment.room as Room).office === "object" &&
                  typeof ((appointment?.room as Room).office as any)
                    .location === "object"
                    ? ((appointment?.room as Room).office as any).location
                        .name || ""
                    : "No location specified"
                }
                disabled
                className="w-full p-4 bg-gray-200 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="field">
              <label htmlFor="office" className="block font-medium mb-2">
                Office
              </label>
              <InputText
                id="office"
                value={
                  typeof appointment.room === "object" &&
                  appointment.room !== null &&
                  typeof (appointment?.room as Room).office === "object"
                    ? ((appointment?.room as Room).office as Office).name || ""
                    : "No office"
                }
                disabled
                className="w-full p-4 bg-gray-200 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
            <div className="field">
              <label htmlFor="room" className="block font-medium mb-2">
                Room
              </label>
              <InputText
                id="room"
                value={
                  typeof appointment.room === "object" &&
                  appointment.room !== null
                    ? (appointment?.room as Room).name || ""
                    : "No room"
                }
                disabled
                className="w-full p-4 bg-gray-200 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AppointmentDetail;
