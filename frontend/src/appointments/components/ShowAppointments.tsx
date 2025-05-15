import React from "react";
import CustomButton from "@/shared/components/Button/Button";
import InputText from "@/shared/components/InputText/InputText";
import SearchComponent from "@/shared/components/Search/SearchComponent";
import { Card } from "primereact/card";
import { Badge } from "primereact/badge";
import { Dropdown } from "primereact/dropdown";
import { ProgressSpinner } from "primereact/progressspinner";
import { Paginator } from "primereact/paginator";
import { Dialog } from "primereact/dialog";
import { Calendar } from "primereact/calendar";
import { Appointment } from "@/domain/entities/Appointments";
import { InputTextarea } from "primereact/inputtextarea";
import { Staff } from "@/domain/entities/StaffEntity";
import { Room } from "@/domain/entities/RoomEntity";
import CombinedAvailabilityGrid from "./StaffAvailibiltySelector";
import TimeSlotSelector from "@/shared/components/TimeSlotSelector/TimeSlotSelectorRemote";

interface ShowAppointmentsProps {
  appointments: Appointment[];
  paginatedAppointments: Appointment[];
  loading: boolean;
  error: string | null;
  onViewDetails: (appointment: Appointment) => void;
  onCancelAppointment: (appointmentId: number | string) => void;
  onSearch: (searchTerm: string) => void;
  onFilterByStatus: (status: string) => void;
  onRefresh: () => void;
  selectedFilter: string;
  statusFilterOptions: Array<{ label: string; value: string }>;
  formatDate: (date: string | Date) => string;
  first: number;
  rows: number;
  onPageChange: (event: any) => void;
  detailsDialogVisible: boolean;
  setDetailsDialogVisible: (visible: boolean) => void;
  selectedAppointment: Appointment | null;
  newDate: Date | null;
  setNewDate: (date: Date | null) => void;
  isEditingDate: boolean;
  toggleEditDate: () => void;
  handleSaveEdit: () => void;
  staffAvailability?: any[];
  selectedTimeSlot?: string | null;
  onSelectTime: (time: string, staffId: number) => void;
}

const ShowAppointments: React.FC<ShowAppointmentsProps> = ({
  appointments,
  paginatedAppointments,
  loading,
  error,
  onViewDetails,
  onCancelAppointment,
  onSearch,
  onFilterByStatus,
  onRefresh,
  selectedFilter,
  statusFilterOptions,
  formatDate,
  first,
  rows,
  onPageChange,
  detailsDialogVisible,
  setDetailsDialogVisible,
  selectedAppointment,
  newDate,
  setNewDate,
  isEditingDate,
  toggleEditDate,
  handleSaveEdit,
  onSelectTime,
  staffAvailability,
  selectedTimeSlot,
}) => {
  const dialogFooter = (
    <div className="flex justify-end gap-3 px-2 py-1">
      {isEditingDate ? (
        <>
          <CustomButton
            label="Cancel"
            icon="pi pi-times"
            text
            className="px-4 py-2 hover:bg-gray-100"
            onClick={toggleEditDate}
          />
          <CustomButton
            label="Save"
            icon="pi pi-check"
            severity="primary"
            className="px-4 py-2"
            onClick={handleSaveEdit}
          />
        </>
      ) : (
        <CustomButton
          label="Close"
          icon="pi pi-times"
          text
          className="px-4 py-2 hover:bg-gray-100"
          onClick={() => setDetailsDialogVisible(false)}
        />
      )}
    </div>
  );

  return (
    <div className="w-full bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-xl font-medium text-gray-800 mb-1">
          My Appointments
        </h2>
        <p className="text-sm text-gray-500">
          View and manage your scheduled appointments
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-3 mb-5">
        <div className="flex-1">
          <SearchComponent onSearch={onSearch} />
        </div>

        <Dropdown
          options={statusFilterOptions}
          value={selectedFilter}
          onChange={(e) => onFilterByStatus(e.value)}
          placeholder="Filter by status"
          className="w-full md:w-48"
        />

        <CustomButton
          icon="pi pi-refresh"
          text
          rounded
          className="p-button-secondary"
          onClick={onRefresh}
        />
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-10">
          <ProgressSpinner
            style={{ width: "36px", height: "36px" }}
            strokeWidth="4"
          />
        </div>
      ) : appointments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <i className="pi pi-calendar-times text-3xl mb-3 opacity-75"></i>
          <h3 className="text-base font-medium mb-1 text-gray-600">
            No appointments found
          </h3>
          <p className="text-sm mb-3">
            You don't have any scheduled appointments.
          </p>
          <CustomButton
            label="Schedule New Appointment"
            icon="pi pi-plus"
            outlined
            className="hover:shadow-md transition-shadow"
            onClick={() =>
              (window.location.href = "/users/appointments/create")
            }
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
          {paginatedAppointments.map((appointment) => (
            <Card
              key={appointment.id}
              className="border border-gray-100 hover:shadow-md rounded-lg overflow-hidden mx-6"
            >
              <div
                className={`h-1.5 w-full ${
                  appointment.isCita ? "bg-green-500" : "bg-blue-500"
                }`}
              ></div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-gray-800 truncate text-sm">
                    {typeof appointment.procedure === "object"
                      ? (appointment.procedure?.title ?? "Untitled Procedure")
                      : "Untitled Procedure"}
                  </h3>
                  <Badge
                    value={appointment.isCita ? "In-person" : "Remote"}
                    severity={appointment.isCita ? "success" : "info"}
                    className="text-xs px-2 py-1"
                  />
                </div>
                <p className="text-sm mb-2 flex items-center">
                  <i className="pi pi-building text-blue-500 mr-1"></i>
                  {appointment.department?.name || "No Department"}
                </p>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2 min-h-[40px] flex items-start">
                  <i className="pi pi-file-edit text-gray-400 mr-2 mt-0.5 text-orange-500"></i>
                  <span>
                    {appointment.description || "No description provided"}
                  </span>
                </p>
                <div className="mb-3 flex items-center">
                  <div
                    className={`flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                      appointment.status === "in_progress"
                        ? "bg-blue-100 text-blue-800"
                        : appointment.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : appointment.status === "declined"
                            ? "bg-red-100 text-red-800"
                            : appointment.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <i
                      className={`mr-1.5 ${
                        appointment.status === "in_progress"
                          ? "pi pi-clock"
                          : appointment.status === "completed"
                            ? "pi pi-check-circle"
                            : appointment.status === "declined"
                              ? "pi pi-times-circle"
                              : appointment.status === "pending"
                                ? "pi pi-hourglass"
                                : "pi pi-question-circle"
                      }`}
                    ></i>
                    <span className="capitalize">
                      {appointment.status?.replace("_", " ") || "No status"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-xs text-gray-500 mb-3 bg-gray-50 px-2 py-1.5 rounded">
                  <i className="pi pi-calendar mr-2 text-gray-400"></i>
                  <span>{formatDate(appointment.date)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <CustomButton
                    label="Details"
                    severity="secondary"
                    className="flex-1 p-button-sm rounded-lg bg-gray-800 hover:bg-gray-900 text-white border-none shadow-sm transition-all duration-200"
                    onClick={() => onViewDetails(appointment)}
                  />
                  <CustomButton
                    label="Cancel"
                    severity="danger"
                    className={`flex-1 p-button-sm rounded-lg shadow-sm transition-all duration-200 ${
                      appointment.status === "completed" ||
                      appointment.status === "declined"
                        ? "opacity-70 bg-gray-600 text-white border-none"
                        : "bg-red-600 hover:bg-red-700 text-white border-none"
                    }`}
                    onClick={() => onCancelAppointment(appointment.id)}
                    disabled={
                      appointment.status === "completed" ||
                      appointment.status === "declined"
                    }
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      <Paginator
        first={first}
        rows={rows}
        totalRecords={appointments.length}
        onPageChange={onPageChange}
        className="border-t border-gray-100 pt-3"
      />
      <Dialog
        header={
          <div className="flex items-center">
            <i className="pi pi-calendar-plus mr-2 text-blue-500"></i>
            <span className="font-medium">
              {typeof selectedAppointment?.procedure === "object"
                ? (selectedAppointment.procedure?.title ??
                  "Appointment Details")
                : "Appointment Details"}
            </span>
          </div>
        }
        visible={detailsDialogVisible}
        style={{ width: "500px" }}
        onHide={() => setDetailsDialogVisible(false)}
        footer={dialogFooter}
        className="appointment-dialog shadow-lg rounded-lg overflow-hidden"
        headerClassName="bg-slate-50 border-b border-slate-200 p-4"
        contentClassName="p-0"
      >
        {selectedAppointment && (
          <div className="p-4">
            <div className="grid grid-cols-1 gap-4">
              {isEditingDate ? (
                <div className="bg-blue-50 p-4 rounded-lg shadow-sm border border-blue-100">
                  <Calendar
                    value={newDate}
                    onChange={(e) => setNewDate(e.value as Date)}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    showIcon
                  />
                  <div className="flex justify-center mt-4">
                    {!selectedAppointment.isCita ? (
                      <>
                        <div className="w-full">
                          <div className="bg-blue-100 text-blue-800 px-3 py-1.5 rounded-full text-xs font-medium mb-3 inline-flex items-center">
                            <i className="pi pi-desktop mr-1.5"></i>
                            Remote Availability
                          </div>
                          <TimeSlotSelector
                            selectedDate={newDate}
                            timeSlots={[
                              "08:00",
                              "08:30",
                              "09:00",
                              "09:30",
                              "10:00",
                              "10:30",
                              "11:00",
                              "11:30",
                              "12:00",
                              "12:30",
                              "13:00",
                              "13:30",
                              "14:00",
                              "14:30",
                              "15:00",
                            ]}
                            onChange={(date) => {
                              setNewDate(date);
                              const hours = date.getHours();
                              const minutes = date.getMinutes();
                              const timeString = `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
                              onSelectTime(timeString, 0);
                            }}
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-full">
                          <div className="bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-xs font-medium mb-3 inline-flex items-center">
                            <i className="pi pi-user-plus mr-1.5"></i>
                            In-person Availability
                          </div>
                          <CombinedAvailabilityGrid
                            staffList={staffAvailability || []}
                            selectedTime={selectedTimeSlot ?? null}
                            onSelectTime={onSelectTime}
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-slate-50 p-4 rounded-lg transition-all duration-200 hover:shadow-sm">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <i className="pi pi-calendar text-blue-500 mr-2"></i>
                        <h3 className="text-sm font-semibold text-gray-700">
                          Date & Time
                        </h3>
                      </div>
                      <CustomButton
                        icon="pi pi-pencil"
                        rounded
                        text
                        className="hover:bg-blue-50"
                        onClick={toggleEditDate}
                        tooltip="Edit date and time"
                        disabled={
                          selectedAppointment.status === "completed" ||
                          selectedAppointment.status === "declined"
                        }
                      />
                    </div>
                    <div className="pl-6 mt-2">
                      <InputText
                        value={formatDate(selectedAppointment.date)}
                        className="w-full border border-gray-300 bg-white text-slate-700"
                        disabled
                      />
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <i className="pi pi-tag text-green-500 mr-2"></i>
                      <h3 className="text-sm font-semibold text-gray-700">
                        Type
                      </h3>
                    </div>
                    <div className="pl-6">
                      {selectedAppointment.isCita ? (
                        <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm inline-flex items-center">
                          <i className="pi pi-user mr-2"></i> In-person
                        </span>
                      ) : (
                        <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-sm inline-flex items-center">
                          <i className="pi pi-desktop mr-2"></i> Remote
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <i className="pi pi-building text-purple-500 mr-2"></i>
                      <h3 className="text-sm font-semibold text-gray-700">
                        Department
                      </h3>
                    </div>
                    <div className="pl-6">
                      <InputText
                        value={
                          selectedAppointment.department?.name ||
                          "No Department"
                        }
                        className="w-full border border-gray-300 bg-white text-slate-700"
                        disabled
                      />
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <i className="pi pi-sitemap text-indigo-500 mr-2"></i>
                      <h3 className="text-sm font-semibold text-gray-700">
                        Subdepartment
                      </h3>
                    </div>
                    <div className="pl-6">
                      <InputText
                        value={
                          selectedAppointment.subdepartment?.name ||
                          "No Subdepartment"
                        }
                        className="w-full border border-gray-300 bg-white text-slate-700"
                        disabled
                      />
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <i className="pi pi-file-edit text-amber-500 mr-2"></i>
                      <h3 className="text-sm font-semibold text-gray-700">
                        Description
                      </h3>
                    </div>
                    <div className="pl-6">
                      <InputTextarea
                        className="p-inputtextarea w-full border border-gray-300 rounded bg-white resize-none cursor-default text-slate-700"
                        disabled
                        rows={3}
                        value={
                          selectedAppointment.description ||
                          "No description provided"
                        }
                      />
                    </div>
                  </div>
                  {selectedAppointment.staff && selectedAppointment.room && (
                    <div className="bg-slate-50 p-4 rounded-lg">
                      <div className="flex items-center mb-2">
                        <i className="pi pi-key text-orange-500 mr-2"></i>
                        <h3 className="text-sm font-semibold text-gray-700">
                          Staff
                        </h3>
                      </div>
                      <div className="pl-6">
                        <div className="bg-white font-mono text-center p-2 rounded border border-gray-300 text-lg tracking-wider">
                          {typeof selectedAppointment.staff === "object" &&
                          selectedAppointment.staff !== null
                            ? (selectedAppointment.staff as Staff).name
                            : selectedAppointment.staff}{" "}
                          {typeof selectedAppointment.room === "object" &&
                          selectedAppointment.room !== null
                            ? (selectedAppointment.room as Room).name
                            : selectedAppointment.room}
                        </div>
                      </div>
                    </div>
                  )}
                  {typeof selectedAppointment.room === "object" &&
                    selectedAppointment.room !== null &&
                    (selectedAppointment.room as Room).office && (
                      <div className="bg-slate-50 p-4 rounded-lg mt-3">
                        <div className="flex items-center mb-2">
                          <i className="pi pi-building text-blue-600 mr-2"></i>
                          <h3 className="text-sm font-semibold text-gray-700">
                            Office Location
                          </h3>
                        </div>
                        <div className="pl-6">
                          <div className="bg-white p-3 rounded border border-gray-300">
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center">
                                <span className="text-xs font-medium text-gray-500 w-24">
                                  Office:
                                </span>
                                <span className="text-sm">
                                  {(selectedAppointment.room as Room).name ||
                                    "N/A"}
                                </span>
                              </div>
                              <div className="flex items-center">
                                <span className="text-xs font-medium text-gray-500 w-24">
                                  Floor:
                                </span>
                                <span className="text-sm">
                                  {(selectedAppointment.room as Room).office
                                    ?.floor || "N/A"}
                                </span>
                              </div>
                              <div className="flex items-center">
                                <span className="text-xs font-medium text-gray-500 w-24">
                                  Address:
                                </span>
                                <span className="text-sm">
                                  {(selectedAppointment.room as Room).address ||
                                    "N/A"}
                                </span>
                              </div>

                              {(selectedAppointment.room as Room).office
                                ?.location && (
                                <>
                                  <div className="border-t border-gray-200 my-2"></div>
                                  <div className="flex items-center">
                                    <span className="text-xs font-medium text-gray-500 w-24">
                                      City:
                                    </span>
                                    <span className="text-sm">
                                      {(selectedAppointment.room as Room).office
                                        .location?.name || "N/A"}
                                    </span>
                                  </div>
                                  <div className="flex items-center">
                                    <span className="text-xs font-medium text-gray-500 w-24">
                                      Postal Code:
                                    </span>
                                    <span className="text-sm">
                                      {selectedAppointment.room.office.location
                                        ?.postalCode || "N/A"}
                                    </span>
                                  </div>
                                  <div className="flex items-center">
                                    <span className="text-xs font-medium text-gray-500 w-24">
                                      Region:
                                    </span>
                                    <span className="text-sm">
                                      {selectedAppointment.room.office.location
                                        ?.autonomous_community || "N/A"}
                                    </span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                </>
              )}
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
};

export default ShowAppointments;
