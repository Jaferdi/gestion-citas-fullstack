import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { AutoComplete } from "primereact/autocomplete";
import CustomStepper, { StepItem } from "@/shared/components/Steppers/Steppers";
import { Appointment } from "@/domain/entities/Appointments";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { ProgressSpinner } from "primereact/progressspinner";
import { Location } from "@/domain/entities/LocationEntity";
import { Office } from "@/domain/entities/OfficesEntity";
import { Checkbox } from "primereact/checkbox";
import CustomButton from "@/shared/components/Button/Button";
import { Calendar } from "primereact/calendar";
import { Room } from "@/domain/entities/RoomEntity";
import { Staff } from "@/domain/entities/StaffEntity";
import { Message } from "primereact/message";
import CombinedAvailabilityGrid from "./StaffAvailibiltySelector";
import TimeSlotSelector from "@/shared/components/TimeSlotSelector/TimeSlotSelectorRemote";
import DragDropFileUpload from "@/shared/components/UploadFiles/UploadFIles";

interface SteppedAppointmentFormProps {
  newEntity?: Appointment;
  users?: UsersEntity | any;
  errors?: Record<string, string[]>;
  departments?: Department[];
  subdepartments?: SubDepartment[];
  procedure?: Procedures[];
  locations?: Location[];
  offices?: Office[];
  rooms?: Room[];
  checked?: boolean;
  selectedDepartment?: Department | null;
  selectedSubDepartment?: SubDepartment | null;
  selectedProcedure?: Procedures | null;
  selectedLocation?: Location | null;
  selectedOffice?: Office | null;
  selectedRoom?: Room | null;
  selectedStaff?: Staff | null;
  staffLoading?: boolean;
  staffError?: string | null;
  staffAvailability?: any[];
  selectedTimeSlot?: string | null;
  handleSave?: () => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement> | any) => void;
  onSelectTime: (time: string, staffId: number) => void;
  onFilesSelected?: (files: File[]) => void;
}

const SteppedAppointmentForm: React.FC<SteppedAppointmentFormProps> = ({
  newEntity,
  users,
  errors = {},
  departments = [],
  subdepartments = [],
  procedure = [],
  locations = [],
  offices = [],
  rooms = [],
  checked = false,
  selectedDepartment,
  selectedSubDepartment,
  selectedProcedure,
  selectedLocation,
  selectedOffice,
  selectedRoom,
  selectedStaff,
  staffLoading = false,
  staffError = null,
  staffAvailability = [],
  selectedTimeSlot = null,
  onSelectTime,
  handleChange,
  handleSave,
  onFilesSelected = () => {},
}) => {
  const user = users || (newEntity && newEntity.user) || {};
  const [filteredDepartments, setFilteredDepartments] = useState<Department[]>(
    []
  );
  const [filteredSubDepartments, setFilteredSubDepartments] = useState<
    SubDepartment[]
  >([]);
  const [filteredProcedures, setFilteredProcedures] = useState<Procedures[]>(
    []
  );
  const [filteredLocations, setFilteredLocations] = useState<Location[]>([]);
  const [filteredOffices, setFilteredOffices] = useState<Office[]>([]);
  const [filteredRooms, setFilteredRooms] = useState<Room[]>([]);
  const searchDepartments = (event: { query: string }) => {
    const query = event.query.toLowerCase();
    const filtered = departments.filter((dept) =>
      dept.name.toLowerCase().includes(query)
    );
    setFilteredDepartments(filtered);
  };

  const searchSubDepartments = (event: { query: string }) => {
    const query = event.query.toLowerCase();
    const filtered = subdepartments.filter((subdept) =>
      subdept.name.toLowerCase().includes(query)
    );
    setFilteredSubDepartments(filtered);
  };
  const searchProcedures = (event: { query: string }) => {
    const query = event.query.toLowerCase();
    const filtered = procedure.filter((proc) =>
      proc.title.toLowerCase().includes(query)
    );
    setFilteredProcedures(filtered);
  };

  const searchLocations = (event: { query: string }) => {
    const query = event.query.toLowerCase();
    const filtered = locations?.filter((loc) =>
      loc.name.toLowerCase().includes(query)
    );
    setFilteredLocations(filtered);
  };

  const searchOffices = (event: { query: string }) => {
    const query = event.query.toLowerCase();
    const filtered = offices?.filter((office) =>
      office.name.toLowerCase().includes(query)
    );
    setFilteredOffices(filtered);
  };

  const searchRooms = (event: { query: string }) => {
    const query = event.query.toLowerCase();
    const filtered = rooms?.filter((room) =>
      room.name.toLowerCase().includes(query)
    );
    setFilteredRooms(filtered);
  };

  const userInformationStep = (
    <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mx-8">
      <div className="p-8 space-y-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <i className="pi pi-user text-indigo-600"></i>
              User Name
            </label>
            <div className="relative">
              <InputText
                id="name"
                value={user.firstname ?? ""}
                disabled
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <i className="pi pi-envelope text-indigo-600"></i>
              Email
            </label>
            <div className="relative">
              <InputText
                id="email"
                value={user.email ?? ""}
                disabled
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label
              htmlFor="phoneNumber"
              className="block text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <i className="pi pi-phone text-indigo-600"></i>
              Phone Number
            </label>
            <div className="relative">
              <InputText
                id="phoneNumber"
                value={user.phoneNumber ?? ""}
                disabled
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label
              htmlFor="dni"
              className="block text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <i className="pi pi-id-card text-indigo-600 "></i>
              DNI
            </label>
            <div className="relative">
              <InputText
                id="dni"
                value={user.dni ?? ""}
                disabled
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-700"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
          <div className="flex items-start">
            <i className="pi pi-info-circle text-blue-500 text-xl mr-3 mt-0.5"></i>
            <div>
              <p className="text-sm text-blue-800 font-medium">
                User Information
              </p>
              <p className="text-xs text-blue-600 mt-1">
                This information is retrieved from your account. To update it,
                please request a change through the support team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const ProcedureInformationStep = (
    <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mx-8">
      <div className="p-8 space-y-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <label
              htmlFor="department"
              className="block text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <i className="pi pi-building text-indigo-600"></i>
              Department
            </label>
            <div className="relative group">
              <AutoComplete
                id="department"
                field="name"
                value={selectedDepartment}
                suggestions={filteredDepartments}
                completeMethod={searchDepartments}
                onChange={handleChange}
                dropdown
                placeholder="Select a department"
                className="w-full p-3 border border-gray-200 rounded-xl shadow-sm group-hover:border-indigo-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-4">
            <label
              htmlFor="subdepartment"
              className="block text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <i className="pi pi-folder text-indigo-600"></i>
              Subdepartment
            </label>
            <div className="relative group">
              <AutoComplete
                id="subdepartment"
                field="name"
                value={selectedSubDepartment}
                suggestions={filteredSubDepartments}
                completeMethod={searchSubDepartments}
                onChange={handleChange}
                dropdown
                placeholder="Select a subdepartment"
                className="w-full p-3 border border-gray-200 rounded-xl shadow-sm group-hover:border-indigo-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                disabled={!selectedDepartment || subdepartments.length === 0}
              />
              {(!selectedDepartment || subdepartments.length === 0) && (
                <div className="absolute inset-0 bg-gray-50 bg-opacity-80 backdrop-blur-sm flex items-center justify-center rounded-xl pointer-events-none">
                  <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex items-center">
                    <i className="pi pi-info-circle text-indigo-500 mr-2 text-lg"></i>
                    <span className="text-gray-600 text-sm font-medium">
                      Select a department first
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
          <label
            htmlFor="procedures"
            className="block text-sm font-medium text-indigo-700 flex items-center gap-2"
          >
            <i className="pi pi-file-o text-indigo-600"></i>
            <span className="text-gray-600 text-sm font-medium">
              Procedures
            </span>
          </label>
          <div className="relative group">
            <AutoComplete
              id="procedures"
              field="title"
              value={selectedProcedure}
              suggestions={filteredProcedures}
              completeMethod={searchProcedures}
              onChange={handleChange}
              dropdown
              placeholder="Select a Procedure"
              className="w-full p-3 bg-white border border-indigo-200 rounded-xl shadow-sm group-hover:border-indigo-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              disabled={!procedure || procedure.length === 0}
            />
            {(!procedure || procedure.length === 0) && (
              <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex items-center justify-center rounded-xl pointer-events-none">
                <div className="bg-indigo-50 px-4 py-2 rounded-lg shadow-sm flex items-center">
                  <i className="pi pi-info-circle text-indigo-500 mr-2 text-lg"></i>
                  <span className="text-indigo-600 text-sm font-medium">
                    Select a subdepartment first
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
        {filteredDepartments.length === 0 && (
          <div className="py-6 flex flex-col items-center justify-center space-y-3 bg-gray-50 rounded-xl border border-gray-100">
            <ProgressSpinner
              style={{ width: "36px", height: "36px" }}
              strokeWidth="4"
              fill="var(--surface-ground)"
              animationDuration=".5s"
            />
            <span className="text-gray-500 text-sm font-medium">
              Loading available options... Write a department name
            </span>
          </div>
        )}
      </div>
    </div>
  );

  const locationInformationStep = (
    <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mx-8">
      <div className="p-8 space-y-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <label
              htmlFor="location"
              className="block text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <i className="pi pi-map-marker text-indigo-600"></i>
              Location
            </label>
            <div className="relative group">
              <AutoComplete
                id="location"
                field="name"
                value={selectedLocation}
                suggestions={filteredLocations}
                completeMethod={searchLocations}
                onChange={handleChange}
                dropdown
                placeholder="Select a location"
                className="w-full p-3 border border-gray-200 rounded-xl shadow-sm group-hover:border-indigo-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
              {(!selectedDepartment || departments.length === 0) && (
                <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex items-center justify-center rounded-xl pointer-events-none">
                  <div className="bg-indigo-50 px-4 py-2 rounded-lg shadow-sm flex items-center">
                    <i className="pi pi-info-circle text-indigo-500 mr-2 text-lg"></i>
                    <span className="text-indigo-600 text-sm font-medium">
                      Select a department first
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <label
              htmlFor="office"
              className="block text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <i className="pi pi-folder text-indigo-600"></i>
              Office
            </label>
            <div className="relative group">
              <AutoComplete
                id="office"
                field="name"
                value={selectedOffice}
                suggestions={filteredOffices}
                completeMethod={searchOffices}
                onChange={handleChange}
                dropdown
                placeholder="Select an office"
                className="w-full p-3 border border-gray-200 rounded-xl shadow-sm group-hover:border-indigo-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
                disabled={!selectedLocation || locations.length === 0}
              />
              {(!selectedLocation || locations.length === 0) && (
                <div className="absolute inset-0 bg-gray-50 bg-opacity-80 backdrop-blur-sm flex items-center justify-center rounded-xl pointer-events-none">
                  <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex items-center">
                    <i className="pi pi-info-circle text-indigo-500 mr-2 text-lg"></i>
                    <span className="text-gray-600 text-sm font-medium">
                      Select a location first
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
          <label
            htmlFor="description"
            className="block text-sm font-medium text-indigo-700 flex items-center gap-2"
          >
            <i className="pi pi-file-o text-indigo-600"></i>
            <span className="text-gray-600 text-sm font-medium">
              Description
            </span>
          </label>
          <div className="relative group">
            <InputText
              id="description"
              name="description"
              value={newEntity?.description || ""}
              onChange={handleChange}
              placeholder="Description"
              className="w-full p-3 border border-gray-300 rounded-lg..."
            />
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="isCita"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 cursor-pointer"
          >
            <div className="p-checkbox p-component">
              <div className="p-checkbox-box">
                <Checkbox
                  id="isCita"
                  name="isCita"
                  onChange={handleChange}
                  checked={checked}
                  className="border border-indigo-500 rounded-md shadow-sm hover:border-indigo-300 focus:ring-2 focus:ring-indigo-500 transition-all duration-200"
                ></Checkbox>
              </div>
            </div>
            Is this an in-person appointment?
          </label>
          <p className="text-xs text-gray-500 mt-1 ml-6">
            Check this if you want to schedule a specific in-person appointment
            time
          </p>
        </div>

        <div className="space-y-4 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
          <label
            htmlFor="appointmentDate"
            className="block text-sm font-medium text-indigo-700 flex items-center gap-2"
          >
            <i className="pi pi-calendar text-indigo-600"></i>
            <span className="text-gray-600 text-sm font-medium">
              Appointment Date & Time
            </span>
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative group">
              <Calendar
                id="date"
                name="date"
                value={newEntity?.date || null}
                onChange={handleChange}
                showIcon
                dateFormat="dd/mm/yy"
                minDate={new Date()}
                placeholder="Select Date"
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm transition-all duration-200 hover:border-indigo-300"
                panelClassName="text-base shadow-lg border border-gray-200 calendar-panel-with-weekdays p-3"
                disabledDays={[0, 6]}
              />
            </div>
            {!checked && newEntity?.date && (
              <div className="md:col-span-2 mt-2">
                <TimeSlotSelector
                  selectedDate={newEntity?.date}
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
                  onChange={(date) =>
                    handleChange({
                      target: { id: "date", name: "date" },
                      value: date,
                    })
                  }
                  variant="success"
                />
              </div>
            )}
          </div>
        </div>
        <div className="space-y-4">
          <label
            htmlFor="room"
            className="block text-sm font-medium text-gray-700 flex items-center gap-2"
          >
            <i className="pi pi-folder text-indigo-600"></i>
            Room
          </label>
          <div className="relative group">
            <AutoComplete
              id="room"
              field="name"
              value={selectedRoom}
              suggestions={filteredRooms}
              completeMethod={searchRooms}
              onChange={handleChange}
              dropdown
              placeholder="Select a room"
              className="w-full p-3 border border-gray-200 rounded-xl shadow-sm group-hover:border-indigo-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              disabled={!checked || !selectedOffice || offices.length === 0}
            />
            {(!checked || offices.length === 0) && (
              <div className="absolute inset-0 bg-gray-50 bg-opacity-80 backdrop-blur-sm flex items-center justify-center rounded-xl pointer-events-none">
                <div className="bg-white px-4 py-2 rounded-lg shadow-sm flex items-center">
                  <i className="pi pi-info-circle text-indigo-500 mr-2 text-lg"></i>
                  <span className="text-gray-600 text-sm font-medium">
                    Check 'Is this an in-person appointment?' and select an
                    office to enable room selection
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
        {selectedRoom && newEntity?.date && checked && (
          <div className="mt-6 p-5 border border-gray-200 rounded-xl bg-white shadow-sm">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <i className="pi pi-users text-indigo-600 mr-2"></i>
              Staff Availability
            </h3>
            <CombinedAvailabilityGrid
              staffList={staffAvailability}
              selectedTime={selectedTimeSlot}
              onSelectTime={onSelectTime}
              selectedDate={newEntity?.date}
            />
          </div>
        )}
        {selectedRoom && (
          <div className="mt-5 p-5 border border-gray-200 rounded-xl bg-white shadow-sm">
            <h3 className="text-lg font-medium text-gray-800 mb-3 flex items-center">
              <i className="pi pi-user-plus text-indigo-600 mr-2"></i>
              Assigned Staff
            </h3>
            {staffLoading ? (
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <ProgressSpinner style={{ width: "24px", height: "24px" }} />
                <span className="text-gray-600">
                  Loading staff information...
                </span>
              </div>
            ) : selectedStaff ? (
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                    <i className="pi pi-user text-indigo-600"></i>
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">
                      {selectedStaff.name}
                    </div>
                    {selectedStaff.position && (
                      <div className="text-sm text-gray-600">
                        {selectedStaff.position}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <Message
                severity="info"
                text="No staff available for this room and schedule until you select a time."
              />
            )}
            {staffError && <Message severity="error" text={staffError} />}
          </div>
        )}

        {filteredDepartments.length === 0 && (
          <div className="p-5 flex flex-col items-center justify-center space-y-3 bg-gray-50 rounded-xl border border-gray-100">
            <div className="w-10 h-10 relative">
              <ProgressSpinner
                style={{ width: "100%", height: "100%" }}
                strokeWidth="4"
                fill="var(--surface-ground)"
                animationDuration=".5s"
              />
            </div>
            <span className="text-gray-500 text-sm font-medium">
              Loading available options...
            </span>
          </div>
        )}        <div className="space-y-4 bg-indigo-50 p-6 rounded-2xl border border-indigo-100 mt-6">
          <label
            htmlFor="documents"
            className="block text-sm font-medium text-indigo-700 flex items-center gap-2"
          >
            <i className="pi pi-paperclip text-indigo-600"></i>
            <span className="text-gray-600 text-sm font-medium">
              Supporting Documents
            </span>
          </label>
          <p className="text-sm text-gray-500 mb-4">
            Upload any supporting documents for your appointment (medical records, referrals, etc.)
          </p>
          <DragDropFileUpload 
            onFilesSelected={onFilesSelected}
            accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx"
            maxFileSize={15000000}
          />
          <div className="mt-3 text-xs text-gray-500">
            <div className="flex items-center text-blue-600">
              <i className="pi pi-info-circle mr-2"></i>
              <span>
                Accepted file types: Images, PDF, Word and Excel documents
              </span>
            </div>
            <div className="flex items-center mt-1 text-blue-600">
              <i className="pi pi-check-circle mr-2"></i>
              <span>
                Maximum file size: 15MB per file
              </span>
            </div>
            <div className="mt-3 p-2 bg-blue-50 border border-blue-100 rounded text-blue-700">
              Files will be securely stored and accessible when viewing your appointment details.
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-6">
          <CustomButton
            type="button"
            onClick={handleSave}
            className={`
      inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm
      transition-all duration-200
      ${
        !selectedDepartment ||
        !selectedSubDepartment ||
        !selectedProcedure ||
        !selectedLocation ||
        !selectedOffice ||
        !newEntity?.description
          ? "bg-gray-300 text-gray-600 cursor-not-allowed"
          : "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      }
    `}
            disabled={
              !selectedDepartment ||
              !selectedSubDepartment ||
              !selectedProcedure ||
              !selectedLocation ||
              !selectedOffice ||
              !newEntity?.description
            }
          >
            <i className="pi pi-calendar-plus mr-2"></i>
            Create Appointment
          </CustomButton>
        </div>
      </div>
    </div>
  );

  const steps: StepItem[] = [
    {
      header: "User Details",
      content: userInformationStep,
      hideNextButton: false,
    },
    {
      header: "Procedure Selection",
      content: ProcedureInformationStep,
      nextButtonDisabled:
        !selectedDepartment || !selectedSubDepartment || !selectedProcedure,
    },
    {
      header: "Location",
      content: locationInformationStep,
      hideNextButton: true,
      hideBackButton: false,
    },
  ];

  return (
    <CustomStepper
      steps={steps}
      orientation="vertical"
      style={{ width: "100%" }}
    />
  );
};

export default SteppedAppointmentForm;
