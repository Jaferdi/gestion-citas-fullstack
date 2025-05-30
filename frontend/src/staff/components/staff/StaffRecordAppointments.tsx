import React, { useState } from "react";
import { ProgressSpinner } from "primereact/progressspinner";
import { Appointment } from "@/domain/entities/Appointments";
import AppointmentCalendarView from "@/shared/components/CalendarView/AppointmentCalendarView";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import CustomButton from "@/shared/components/Button/Button";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import { useRouter } from "next/navigation";

interface StaffRecordAppointmentsProps {
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
  onViewDetails: (appointment: Appointment) => void;
  onCancelAppointment: (appointmentId: number | string) => void;
  formatDate: (date: string | Date) => string;
  onBack?: () => void; // Optional callback for custom back functionality
}

const StaffRecordAppointments: React.FC<StaffRecordAppointmentsProps> = ({
  appointments,
  onViewDetails,
  onCancelAppointment,
  formatDate,
  loading,
  error,
  onBack
}) => {
  const navigate = useRouter();
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<Date | null>(
    new Date()
  );
  
  const [detailsDialogVisible, setDetailsDialogVisible] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  
  const handleViewDetails = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setDetailsDialogVisible(true);
    onViewDetails(appointment);
  };
  
  const handleBackClick = () => {
    if (onBack) {
      onBack();
    } else {
      navigate.back();
    }
  };
  
  const dialogFooter = (
    <div className="flex justify-end gap-3 px-2 py-1">
      <CustomButton
        label="Close"
        icon="pi pi-times"
        text
        className="px-4 py-2 hover:bg-gray-100"
        onClick={() => setDetailsDialogVisible(false)}
      />
    </div>
  );
    return (
    <>
      <div className="mb-6 border-b pb-4">
        <div className="flex items-center mb-2">
          <button 
            onClick={handleBackClick}
            className="mr-3 flex items-center justify-center w-8 h-8 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-200"
            aria-label="Go back"
          >
            <i className="pi pi-arrow-left text-lg"></i>
          </button>
          <h2 className="text-2xl font-bold text-gray-800">
            Staff Appointments Calendar
          </h2>
        </div>
        <p className="text-sm text-gray-500 flex items-center ml-8">
          <i className="pi pi-calendar-plus mr-2 text-blue-500"></i>
          View and manage scheduled appointments
        </p>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center py-16">
          <ProgressSpinner style={{ width: '50px', height: '50px' }} />
          <span className="ml-4 text-gray-600">Loading appointments...</span>
        </div>
      ) : error ? (
        <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-md">
          {error}
        </div>
      ) : (
        <AppointmentCalendarView
          appointments={appointments}
          onViewDetails={handleViewDetails}
          onCancelAppointment={onCancelAppointment}
          formatDate={formatDate}
          selectedCalendarDate={selectedCalendarDate}
          setSelectedCalendarDate={setSelectedCalendarDate}
          title="Appointments for selected day"
        />
      )}
      <Dialog
        header={
          <div className="flex items-center">
            <i className="pi pi-calendar-plus mr-2 text-blue-500"></i>
            <span className="font-medium">
              {typeof selectedAppointment?.procedure === "object" &&
              selectedAppointment?.procedure !== null
                ? ((selectedAppointment.procedure as { title?: string })?.title ?? "Appointment Details")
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
              <div className="bg-blue-50 p-4 rounded-lg hover:shadow-md border border-blue-100 transition-all duration-200">
                <div className="flex items-center mb-2">
                  <i className="pi pi-user-plus text-blue-500 mr-2 text-lg"></i>
                  <h3 className="text-sm font-semibold text-gray-700">
                    Requested By
                  </h3>
                </div>
                <div className="pl-6">
                  <div className="bg-white p-3 rounded-lg border border-gray-300 shadow-sm">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center">
                        <span className="text-xs font-medium text-gray-500 w-24 flex items-center">
                          <i className="pi pi-id-card text-blue-500 mr-1"></i>{" "}
                          Name:
                        </span>
                        <span className="text-sm font-medium">
                          {typeof selectedAppointment.user === "object" &&
                          selectedAppointment.user !== null
                            ? (selectedAppointment.user as UsersEntity).firstname || "N/A"
                            : typeof selectedAppointment.user === "number"
                              ? `User ID: ${selectedAppointment.user}`
                              : "N/A"}
                        </span>
                      </div>
                      
                      <div className="flex items-center">
                        <span className="text-xs font-medium text-gray-500 w-24 flex items-center">
                          <i className="pi pi-envelope text-blue-500 mr-1"></i>{" "}
                          Email:
                        </span>
                        <span className="text-sm">
                          {typeof selectedAppointment.user === "object" &&
                          selectedAppointment.user !== null
                            ? (selectedAppointment.user as UsersEntity).email || "N/A"
                            : "N/A"}
                        </span>
                      </div>
                      
                      <div className="flex items-center">
                        <span className="text-xs font-medium text-gray-500 w-24 flex items-center">
                          <i className="pi pi-phone text-blue-500 mr-1"></i>{" "}
                          Phone:
                        </span>
                        <span className="text-sm">
                          {typeof selectedAppointment.user === "object" &&
                          selectedAppointment.user !== null
                            ? (selectedAppointment.user as UsersEntity).phoneNumber || "N/A"
                            : "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-lg transition-all duration-200 hover:shadow-md border border-slate-100">
                <div className="flex items-center">
                  <i className="pi pi-calendar text-blue-500 mr-2 text-lg"></i>
                  <h3 className="text-sm font-semibold text-gray-700">Date & Time</h3>
                </div>
                <div className="pl-6 mt-2">
                  <InputText
                    value={formatDate(selectedAppointment.date)}
                    className="w-full border border-gray-300 bg-white text-slate-700"
                    disabled
                  />
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200">
                <div className="flex items-center mb-2">
                  <i className="pi pi-tag text-green-500 mr-2 text-lg"></i>
                  <h3 className="text-sm font-semibold text-gray-700">Type</h3>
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
              <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200">
                <div className="flex items-center mb-2">
                  <i className="pi pi-building text-purple-500 mr-2 text-lg"></i>
                  <h3 className="text-sm font-semibold text-gray-700">Department</h3>
                </div>
                <div className="pl-6">
                  <InputText
                    value={
                      typeof selectedAppointment.department === "object" &&
                      selectedAppointment.department !== null
                        ? "name" in selectedAppointment.department
                          ? (selectedAppointment.department as { name: string }).name
                          : "No Department"
                        : typeof selectedAppointment.department === "number"
                          ? `Department ID: ${selectedAppointment.department}`
                          : "No Department"
                    }
                    className="w-full border border-gray-300 bg-white text-slate-700"
                    disabled
                  />
                </div>
              </div>
              {selectedAppointment.subdepartment && (
                <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200">
                  <div className="flex items-center mb-2">
                    <i className="pi pi-sitemap text-indigo-500 mr-2 text-lg"></i>
                    <h3 className="text-sm font-semibold text-gray-700">Subdepartment</h3>
                  </div>
                  <div className="pl-6">
                    <InputText
                      value={
                        typeof selectedAppointment.subdepartment === "object" &&
                        selectedAppointment.subdepartment !== null
                          ? (selectedAppointment.subdepartment as { name?: string }).name || "No Subdepartment"
                          : typeof selectedAppointment.subdepartment === "number"
                            ? `Subdepartment ID: ${selectedAppointment.subdepartment}`
                            : "No Subdepartment"
                      }
                      className="w-full border border-gray-300 bg-white text-slate-700"
                      disabled
                    />
                  </div>
                </div>
              )}
              <div className="bg-slate-50 p-4 rounded-lg hover:shadow-md border border-slate-100 transition-all duration-200">
                <div className="flex items-center mb-2">
                  <i className="pi pi-file-edit text-amber-500 mr-2 text-lg"></i>
                  <h3 className="text-sm font-semibold text-gray-700">Description</h3>
                </div>
                <div className="pl-6">
                  <InputTextarea
                    className="p-inputtextarea w-full border border-gray-300 rounded-lg bg-white resize-none cursor-default text-slate-700 shadow-sm"
                    disabled
                    rows={3}
                    value={selectedAppointment.description || "No description provided"}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
};

export default StaffRecordAppointments;