import React, { useState, useMemo } from "react";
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
import AppointmentCalendarView from "@/shared/components/CalendarView/AppointmentCalendarView";
import DragDropFileUpload from "@/shared/components/UploadFiles/UploadFIles";
import Swal from "sweetalert2";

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
  isUploadingAttachment: boolean;
  toggleAttachmentUpload: () => void;
  onFilesSelected?: (files: File[]) => void;
  onDeleteAttachment?: (fileName: string) => Promise<void>;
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
  isUploadingAttachment,
  toggleAttachmentUpload,
  onFilesSelected = () => {},
  onDeleteAttachment,
}) => {
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<Date | null>(
    null
  );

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
    <div className="w-full bg-white rounded-lg shadow-lg p-6 border border-gray-100">
      <div className="mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          My Appointments
        </h2>
        <p className="text-sm text-gray-500 flex items-center">
          <i className="pi pi-calendar-plus mr-2 text-blue-500"></i>
          View and manage your scheduled appointments
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-4 mb-6 bg-gray-50 p-4 rounded-lg">
        <div className="flex-1">
          <SearchComponent onSearch={onSearch} />
        </div>

        <Dropdown
          options={statusFilterOptions}
          value={selectedFilter}
          onChange={(e) => onFilterByStatus(e.value)}
          placeholder="Filter by status"
          className="w-full border-none md:w-48"
          itemTemplate={(option) => (
            <div className="flex items-center gap-2 py-1">
              <i
                className={`pi ${
                  option.value === "all"
                    ? "pi-list"
                    : option.value === "in-person"
                      ? "pi-user"
                      : option.value === "remote"
                        ? "pi-desktop"
                        : "pi-calendar"
                } text-${
                  option.value === "all"
                    ? "blue"
                    : option.value === "in-person"
                      ? "green"
                      : option.value === "remote"
                        ? "purple"
                        : "orange"
                }-500`}
              ></i>
              <span>{option.label}</span>
            </div>
          )}
          valueTemplate={(option, props) =>
            option ? (
              <div className="flex items-center gap-2">
                <i
                  className={`pi ${
                    option.value === "all"
                      ? "pi-list"
                      : option.value === "in-person"
                        ? "pi-user"
                        : option.value === "remote"
                          ? "pi-desktop"
                          : "pi-calendar"
                  } text-${
                    option.value === "all"
                      ? "blue"
                      : option.value === "in-person"
                        ? "green"
                        : option.value === "remote"
                          ? "purple"
                          : "orange"
                  }-500`}
                ></i>
                <span>{option.label}</span>
              </div>
            ) : (
              props.placeholder
            )
          }
        />

        <CustomButton
          icon="pi pi-refresh"
          text
          rounded
          className="p-button-secondary hover:bg-blue-50 transition-colors"
          tooltip="Refresh appointments"
          onClick={onRefresh}
        />
      </div>{" "}
      {selectedFilter === "calendar" ? (
        <AppointmentCalendarView
          appointments={appointments}
          onViewDetails={onViewDetails}
          onCancelAppointment={onCancelAppointment}
          formatDate={formatDate}
          selectedCalendarDate={selectedCalendarDate}
          setSelectedCalendarDate={setSelectedCalendarDate}
        />
      ) : loading ? (
        <div className="flex justify-center items-center py-16 bg-gray-50 rounded-lg">
          <ProgressSpinner
            style={{ width: "40px", height: "40px" }}
            strokeWidth="4"
            className="text-blue-500"
          />
          <span className="ml-4 text-gray-500 font-medium">
            Loading appointments...
          </span>
        </div>
      ) : appointments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-400 bg-gray-50 rounded-lg">
          <i className="pi pi-calendar-times text-5xl mb-4 opacity-75 text-blue-300"></i>
          <h3 className="text-lg font-medium mb-2 text-gray-600">
            No appointments found
          </h3>
          <p className="text-sm mb-4 text-gray-500">
            You don't have any scheduled appointments yet.
          </p>{" "}
          <CustomButton
            label="Schedule New Appointment"
            icon="pi pi-plus"
            severity="info"
            className="hover:shadow-lg transition-all px-5 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
            onClick={() =>
              (window.location.href = "/users/appointments/create")
            }
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {paginatedAppointments.map((appointment) => (
            <Card
              key={appointment.id}
              className="border border-gray-100 hover:shadow-xl transition-all duration-300 rounded-xl overflow-hidden transform hover:-translate-y-1"
            >
              <div
                className={`h-2.5 w-full ${
                  appointment.isCita
                    ? "bg-gradient-to-r from-green-400 to-green-600"
                    : "bg-gradient-to-r from-blue-400 to-blue-600"
                }`}
              ></div>
              <div className="p-5">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-gray-800 truncate text-base">
                    {typeof appointment.procedure === "object" &&
                    appointment.procedure !== null
                      ? ((appointment.procedure as { title?: string })?.title ??
                        "Untitled Procedure")
                      : "Untitled Procedure"}
                  </h3>
                  <Badge
                    value={appointment.isCita ? "In-person" : "Remote"}
                    severity={appointment.isCita ? "success" : "info"}
                    className="text-xs px-2 py-1"
                  />
                </div>
                <p className="text-sm mb-3 flex items-center text-gray-700">
                  <i className="pi pi-building text-blue-500 mr-2"></i>
                  {typeof appointment.department === "object" &&
                  appointment.department !== null
                    ? (appointment.department as { name?: string }).name ||
                      "No Department"
                    : typeof appointment.department === "number"
                      ? `Department ID: ${appointment.department}`
                      : "No Department"}
                </p>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2 min-h-[40px] flex items-start bg-gray-50 p-3 rounded-lg">
                  <i className="pi pi-file-edit text-orange-500 mr-2 mt-0.5"></i>
                  <span>
                    {appointment.description || "No description provided"}
                  </span>
                </p>
                <div className="mb-4 flex items-center">
                  <div
                    className={`flex items-center px-3 py-1.5 rounded-full text-xs font-medium ${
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
                <div className="flex items-center text-xs text-black mb-4 bg-gray-50 px-3 py-2 rounded-lg">
                  <i className="pi pi-calendar mr-2 text-blue-500"></i>
                  <span className="font-medium">
                    {formatDate(appointment.date)}
                  </span>
                </div>
                <div className="flex justify-between gap-3 mt-2">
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
      )}{" "}
      <Paginator
        first={first}
        rows={rows}
        totalRecords={appointments.length}
        onPageChange={onPageChange}
        className="border-t border-gray-200 pt-5 mt-4 bg-gray-50 p-3 rounded-lg shadow-sm"
        template={{
          layout: "PrevPageLink PageLinks NextPageLink RowsPerPageDropdown",
        }}
      />{" "}
      <Dialog
        header={
          <div className="flex items-center">
            <i className="pi pi-calendar-plus mr-2 text-blue-500"></i>
            <span className="font-medium">
              {typeof selectedAppointment?.procedure === "object" &&
              selectedAppointment.procedure !== null
                ? ((selectedAppointment.procedure as { title?: string })
                    ?.title ?? "Appointment Details")
                : "Appointment Details"}
            </span>
          </div>
        }
        visible={detailsDialogVisible}
        style={{ width: "550px" }}
        onHide={() => setDetailsDialogVisible(false)}
        footer={dialogFooter}
        className="appointment-dialog shadow-xl rounded-lg overflow-hidden"
        headerClassName="bg-gradient-to-r from-blue-50 to-slate-50 border-b border-slate-200 p-4"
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
                              const timeString = `${hours
                                .toString()
                                .padStart(2, "0")}:${minutes
                                .toString()
                                .padStart(2, "0")}`;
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
                  {" "}
                  <div className="bg-slate-50 p-4 rounded-lg transition-all duration-200 hover:shadow-md border border-slate-100">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <i className="pi pi-calendar text-blue-500 mr-2 text-lg"></i>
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
                  </div>{" "}
                  <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200">
                    <div className="flex items-center mb-2">
                      <i className="pi pi-tag text-green-500 mr-2 text-lg"></i>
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
                  </div>{" "}
                  <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200">
                    <div className="flex items-center mb-2">
                      <i className="pi pi-building text-purple-500 mr-2 text-lg"></i>
                      <h3 className="text-sm font-semibold text-gray-700">
                        Department
                      </h3>
                    </div>
                    <div className="pl-6">
                      <InputText
                        value={
                          typeof selectedAppointment.department === "object" &&
                          selectedAppointment.department !== null
                            ? "name" in selectedAppointment.department
                              ? (
                                  selectedAppointment.department as {
                                    name: string;
                                  }
                                ).name
                              : "No Department"
                            : typeof selectedAppointment.department === "number"
                              ? `Department ID: ${selectedAppointment.department}`
                              : "No Department"
                        }
                        className="w-full border border-gray-300 bg-white text-slate-700"
                        disabled
                      />
                    </div>
                  </div>{" "}
                  <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200">
                    <div className="flex items-center mb-2">
                      <i className="pi pi-sitemap text-indigo-500 mr-2 text-lg"></i>
                      <h3 className="text-sm font-semibold text-gray-700">
                        Subdepartment
                      </h3>
                    </div>
                    <div className="pl-6">
                      <InputText
                        value={
                          typeof selectedAppointment.subdepartment ===
                            "object" &&
                          selectedAppointment.subdepartment !== null
                            ? (
                                selectedAppointment.subdepartment as {
                                  name?: string;
                                }
                              ).name || "No Subdepartment"
                            : typeof selectedAppointment.subdepartment ===
                                "number"
                              ? `Subdepartment ID: ${selectedAppointment.subdepartment}`
                              : "No Subdepartment"
                        }
                        className="w-full border border-gray-300 bg-white text-slate-700"
                        disabled
                      />
                    </div>
                  </div>{" "}
                  <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200">
                    <div className="flex items-center mb-2">
                      <i className="pi pi-file-edit text-amber-500 mr-2 text-lg"></i>
                      <h3 className="text-sm font-semibold text-gray-700">
                        Description
                      </h3>
                    </div>
                    <div className="pl-6">
                      {" "}
                      <InputTextarea
                        className="p-inputtextarea w-full border border-gray-300 rounded-lg bg-white resize-none cursor-default text-slate-700 shadow-sm"
                        disabled
                        rows={3}
                        value={
                          selectedAppointment.description ||
                          "No description provided"
                        }
                      />
                    </div>
                  </div>{" "}
                  {selectedAppointment.staff && selectedAppointment.room && (
                    <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200">
                      <div className="flex items-center mb-2">
                        <i className="pi pi-user text-orange-500 mr-2 text-lg"></i>
                        <h3 className="text-sm font-semibold text-gray-700">
                          Staff
                        </h3>
                      </div>
                      <div className="pl-6">
                        <div className="bg-white font-mono text-center p-3 rounded-lg border border-gray-300 text-lg tracking-wider shadow-sm">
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
                      <div className="bg-slate-50 p-4 rounded-lg mt-3 hover:shadow-md border border-slate-100 transition-all duration-200">
                        <div className="flex items-center mb-2">
                          <i className="pi pi-map-marker text-blue-600 mr-2 text-lg"></i>
                          <h3 className="text-sm font-semibold text-gray-700">
                            Office Location
                          </h3>
                        </div>
                        <div className="pl-6">
                          {" "}
                          <div className="bg-white p-3 rounded-lg border border-gray-300 shadow-sm">
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center">
                                {" "}
                                <span className="text-xs font-medium text-gray-500 w-24 flex items-center">
                                  <i className="pi pi-home text-blue-500 mr-1"></i>{" "}
                                  Office:
                                </span>
                                <span className="text-sm font-medium">
                                  {(selectedAppointment.room as Room).name ||
                                    "N/A"}
                                </span>
                              </div>
                              <div className="flex items-center">
                                <span className="text-xs font-medium text-gray-500 w-24">
                                  Floor:
                                </span>
                                <span className="text-sm">
                                  {typeof (selectedAppointment.room as Room)
                                    .office === "object" &&
                                  (selectedAppointment.room as Room).office !==
                                    null
                                    ? (
                                        (selectedAppointment.room as Room)
                                          .office as any
                                      ).floor || "N/A"
                                    : "N/A"}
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
                              {typeof (selectedAppointment.room as Room)
                                .office === "object" &&
                                (selectedAppointment.room as Room).office !==
                                  null &&
                                (
                                  (selectedAppointment.room as Room)
                                    .office as any
                                ).location && (
                                  <>
                                    <div className="flex items-center">
                                      <span className="text-xs font-medium text-gray-500 w-24">
                                        City:
                                      </span>
                                      <span className="text-sm">
                                        {(
                                          (selectedAppointment.room as Room)
                                            .office as any
                                        ).location?.name || "N/A"}
                                      </span>
                                    </div>
                                    <div className="flex items-center">
                                      <span className="text-xs font-medium text-gray-500 w-24">
                                        Postal Code:
                                      </span>
                                      <span className="text-sm">
                                        {(
                                          (selectedAppointment.room as Room)
                                            .office as any
                                        ).location?.postalCode || "N/A"}
                                      </span>
                                    </div>
                                    <div className="flex items-center">
                                      <span className="text-xs font-medium text-gray-500 w-24">
                                        Region:
                                      </span>
                                      <span className="text-sm">
                                        {(
                                          (selectedAppointment.room as Room)
                                            .office as any
                                        ).location?.autonomous_community ||
                                          "N/A"}
                                      </span>
                                    </div>
                                  </>
                                )}{" "}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  {/* File Attachments Section - Always visible */}
                  <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200 mt-3">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center">
                        <i className="pi pi-paperclip text-blue-600 mr-2 text-lg"></i>
                        <h3 className="text-sm font-semibold text-gray-700">
                          Attachments
                        </h3>
                      </div>
                      <CustomButton
                        icon="pi pi-plus"
                        rounded
                        text
                        className="hover:bg-blue-50"
                        onClick={toggleAttachmentUpload}
                        tooltip="Add attachment"
                        disabled={
                          selectedAppointment.status === "completed" ||
                          selectedAppointment.status === "declined"
                        }
                      />
                    </div>
                    <div className="pl-6">
                      {isUploadingAttachment && (
                        <div className="bg-blue-50 p-4 rounded-lg mb-3 border border-blue-200">
                          <div className="mb-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Upload New Attachment
                            </label>
                            <DragDropFileUpload
                              onFilesSelected={(files) => {
                                onFilesSelected(files);
                              }}
                              accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx"
                              maxFileSize={15000000}
                            />
                          </div>
                          <div className="flex justify-end gap-2 mt-2">
                            <CustomButton
                              label="Cancel"
                              icon="pi pi-times"
                              text
                              iconClassName="pi pi-times text-gray-600"
                              className="px-3 py-1.5 bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
                              onClick={toggleAttachmentUpload}
                            />
                            <CustomButton
                              label="Upload"
                              icon="pi pi-upload"
                              className="px-3 py-1.5 bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                              onClick={handleSaveEdit}
                              disabled={
                                !onFilesSelected || onFilesSelected.length === 0
                              }
                            />
                          </div>
                        </div>
                      )}

                      {!selectedAppointment.attachmentUrl &&
                      (!selectedAppointment.additionalAttachments ||
                        selectedAppointment.additionalAttachments.length ===
                          0) &&
                      !isUploadingAttachment ? (
                        <div className="bg-white p-4 rounded-lg border border-gray-300 text-center">
                          <p className="text-gray-500 mb-2">
                            No attachments yet
                          </p>
                          <CustomButton
                            onClick={toggleAttachmentUpload}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium inline-flex items-center"
                            disabled={
                              selectedAppointment.status === "completed" ||
                              selectedAppointment.status === "declined"
                            }
                          />
                          <i className="pi pi-plus mr-1"></i> Add your first
                          attachment
                        </div>
                      ) : (
                        <div className="bg-white p-3 rounded-lg border border-gray-300 shadow-sm">
                          <div className="flex flex-col gap-2">
                            {/* Main attachment */}
                            {selectedAppointment.attachmentUrl && (
                              <div className="flex justify-between items-center py-2 px-3 bg-blue-50 rounded-lg">
                                <div className="flex items-center">
                                  <i className="pi pi-file-pdf text-blue-500 mr-2"></i>
                                  <span className="text-sm font-medium">
                                    {selectedAppointment.attachmentName ||
                                      "Main Document"}
                                  </span>
                                </div>
                                <div className="flex gap-2">
                                  <a
                                    href={
                                      selectedAppointment.attachmentUrl || "#"
                                    }
                                    download={
                                      selectedAppointment.attachmentName ||
                                      "document"
                                    }
                                    className="text-blue-600 hover:text-blue-800 bg-white px-2 py-1 rounded-md text-xs border border-blue-200 shadow-sm flex items-center"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      if (selectedAppointment.attachmentUrl) {
                                        fetch(selectedAppointment.attachmentUrl)
                                          .then((response) => response.blob())
                                          .then((blob) => {
                                            const url =
                                              window.URL.createObjectURL(blob);
                                            const link =
                                              document.createElement("a");
                                            link.href = url;
                                            link.download =
                                              selectedAppointment.attachmentName ||
                                              "document";
                                            document.body.appendChild(link);
                                            link.click();
                                            window.URL.revokeObjectURL(url);
                                            document.body.removeChild(link);
                                          });
                                      }
                                    }}
                                  >
                                    <i className="pi pi-download mr-1"></i>{" "}
                                    Download
                                  </a>
                                  {onDeleteAttachment &&
                                    selectedAppointment.status !==
                                      "completed" &&
                                    selectedAppointment.status !==
                                      "declined" && (
                                      <CustomButton
                                        onClick={() => {
                                          setDetailsDialogVisible(false);
                                          Swal.fire({
                                            title: "Are you sure?",
                                            text: "This attachment will be permanently deleted.",
                                            icon: "warning",
                                            showCancelButton: true,
                                            confirmButtonText:
                                              "Yes, delete it!",
                                            cancelButtonText: "No, cancel",
                                          }).then((result) => {
                                            if (result.isConfirmed) {
                                              const fileName =
                                                selectedAppointment.attachmentUrl
                                                  ? selectedAppointment.attachmentUrl
                                                      .split("/")
                                                      .pop() || ""
                                                  : "";
                                              if (fileName) {
                                                onDeleteAttachment(fileName);
                                              }
                                            } else {
                                              setDetailsDialogVisible(true);
                                            }
                                          });
                                        }}
                                        className="text-red-600 hover:text-red-800 bg-white px-2 py-1 rounded-md text-xs border border-red-200 shadow-sm flex items-center"
                                      >
                                        <i className="pi pi-trash mr-1"></i>{" "}
                                        Delete
                                      </CustomButton>
                                    )}
                                </div>
                              </div>
                            )}

                            {/* Additional attachments */}
                            {selectedAppointment.additionalAttachments &&
                              selectedAppointment.additionalAttachments.map(
                                (attachment, index) => (
                                  <div
                                    key={index}
                                    className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg"
                                  >
                                    <div className="flex items-center">
                                      <i className="pi pi-file text-gray-500 mr-2"></i>
                                      <span className="text-sm font-medium">
                                        {attachment.name}
                                      </span>
                                    </div>
                                    <div className="flex gap-2">
                                      <a
                                        href={attachment.url || "#"}
                                        download={attachment.name}
                                        className="text-blue-600 hover:text-blue-800 bg-white px-2 py-1 rounded-md text-xs border border-blue-200 shadow-sm flex items-center"
                                        onClick={(e) => {
                                          e.preventDefault();
                                          if (attachment.url) {
                                            fetch(attachment.url)
                                              .then((response) =>
                                                response.blob()
                                              )
                                              .then((blob) => {
                                                const url =
                                                  window.URL.createObjectURL(
                                                    blob
                                                  );
                                                const link =
                                                  document.createElement("a");
                                                link.href = url;
                                                link.download = attachment.name;
                                                document.body.appendChild(link);
                                                link.click();
                                                window.URL.revokeObjectURL(url);
                                                document.body.removeChild(link);
                                              });
                                          }
                                        }}
                                      >
                                        <i className="pi pi-download mr-1"></i>{" "}
                                        Download
                                      </a>
                                      {onDeleteAttachment &&
                                        selectedAppointment.status !==
                                          "completed" &&
                                        selectedAppointment.status !==
                                          "declined" && (
                                          <CustomButton
                                            onClick={() => {
                                              setDetailsDialogVisible(false);
                                              Swal.fire({
                                                title: "Are you sure?",
                                                text: "This attachment will be permanently deleted.",
                                                icon: "warning",
                                                showCancelButton: true,
                                                confirmButtonText:
                                                  "Yes, delete it!",
                                                cancelButtonText: "No, cancel",
                                              }).then((result) => {
                                                if (result.isConfirmed) {
                                                  if (attachment.url) {
                                                    const fileName =
                                                      attachment.url
                                                        .split("/")
                                                        .pop() || "";
                                                    if (fileName) {
                                                      onDeleteAttachment(
                                                        fileName
                                                      );
                                                    }
                                                  }
                                                } else {
                                                  setDetailsDialogVisible(true);
                                                }
                                              });
                                            }}
                                            className="text-red-600 hover:text-red-800 bg-white px-2 py-1 rounded-md text-xs border border-red-200 shadow-sm flex items-center"
                                          >
                                            <i className="pi pi-trash mr-1"></i>{" "}
                                            Delete
                                          </CustomButton>
                                        )}
                                    </div>
                                  </div>
                                )
                              )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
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
