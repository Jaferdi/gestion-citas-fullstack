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
  import Swal from "sweetalert2";

interface AppointmentDetailProps {
  appointment: Appointment;
  onStatusChange: (e: React.ChangeEvent<HTMLInputElement> | any) => void;
  reload?: () => void;
}

const AppointmentDetail: React.FC<AppointmentDetailProps> = ({
  appointment,
  onStatusChange,
  reload
}) => {
  const formatDateTime = (dateString: Date) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const handleStatusClick = (status: "completed" | "declined") => {
    Swal.fire({
      title:
        status === "completed"
          ? "Mark as completed?"
          : "Cancel appointment?",
      text:
        status === "completed"
          ? "This will mark the appointment as completed."
          : "This will cancel the appointment.",
      icon: status === "completed" ? "success" : "warning",
      showCancelButton: true,
      confirmButtonColor: status === "completed" ? "#22c55e" : "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText:
        status === "completed" ? "Yes, complete" : "Yes, cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        onStatusChange(status);
        if (reload) reload();
      }
    });
  };

  const actionButtons = (
    <div id="change-status-button" className="flex flex-col sm:flex-row gap-3 justify-center sm:justify-between items-center p-2 w-full">
      <CustomButton
        label="Complete"
        className="p-button-success rounded-lg bg-green-600 hover:bg-green-700 text-white border-none shadow-md py-2 text-md h-10 w-full sm:w-32"
        onClick={() => {
          handleStatusClick("completed");
        }}
      />
      <CustomButton
        label="Cancel"
        className="p-button-danger rounded-lg bg-red-600 hover:bg-red-700 text-white border-none shadow-md py-2 text-md h-10 w-full sm:w-32"
        onClick={() => {
          handleStatusClick("declined");
        }}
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
      className="w-full max-w-full mx-auto px-2 sm:px-4 overflow-hidden"
      footer={actionButtons}
    >
      <div className="space-y-4 sm:space-y-6 overflow-x-hidden">
        <div className="field">
          <h3 className="text-sm sm:text-base font-medium mb-2 text-blue-600">
            Description
          </h3>
          <InputTextarea
            value={appointment.description || "No description"}
            className="w-full p-2 sm:p-3 bg-gray-200 border border-gray-200 rounded-xl text-gray-700"
            rows={2}
          />
        </div>
        <div>
          <h3 className="text-sm sm:text-base font-medium mb-2 text-blue-600">
            User Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="field">
              <label
                htmlFor="user-name"
                className="block font-medium mb-1 text-sm"
              >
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
                className="w-full p-2 sm:p-3 bg-gray-200 border border-gray-200 rounded-xl text-gray-700 text-sm"
              />
            </div>
            <div className="field">
              <label
                htmlFor="user-email"
                className="block font-medium mb-1 text-sm"
              >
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
                className="w-full p-2 sm:p-3 bg-gray-200 border border-gray-200 rounded-xl text-gray-700 text-sm overflow-ellipsis"
              />
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-sm sm:text-base font-medium mb-2 text-blue-600">
            Location
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-3">
            <div className="field">
              <label
                htmlFor="department"
                className="block font-medium mb-1 text-sm"
              >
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
                className="w-full p-2 sm:p-3 bg-gray-200 border border-gray-200 rounded-xl text-gray-700 text-sm"
              />
            </div>
            <div className="field">
              <label
                htmlFor="subdepartment"
                className="block font-medium mb-1 text-sm"
              >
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
                className="w-full p-2 sm:p-3 bg-gray-200 border border-gray-200 rounded-xl text-gray-700 text-sm"
              />
            </div>
            <div className="field">
              <label
                htmlFor="location"
                className="block font-medium mb-1 text-sm"
              >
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
                className="w-full p-2 sm:p-3 bg-gray-200 border border-gray-200 rounded-xl text-gray-700 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="field">
              <label
                htmlFor="office"
                className="block font-medium mb-1 text-sm"
              >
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
                className="w-full p-2 sm:p-3 bg-gray-200 border border-gray-200 rounded-xl text-gray-700 text-sm"
              />
            </div>
            <div className="field">
              <label htmlFor="room" className="block font-medium mb-1 text-sm">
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
                className="w-full p-2 sm:p-3 bg-gray-200 border border-gray-200 rounded-xl text-gray-700 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AppointmentDetail;
