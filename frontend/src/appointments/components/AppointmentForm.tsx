import React from "react";
import InputText from "@/shared/components/InputText/InputText";
import { Appointment } from "@/domain/entities/Appointments";
import { Calendar as DatePicker } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';

interface AppointmentFormProps {
  newEntity: Appointment;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  handleDateChange: (date: Date) => void;
  handleDropdownChange: (field: string, value: any) => void;
  errors?: Record<string, string[]>;
  userOptions?: Array<{ value: number; label: string }>;
  staffOptions?: Array<{ value: number; label: string }>;
  procedureOptions?: Array<{ value: number; label: string }>;
  departmentOptions?: Array<{ value: number; label: string }>;
  subdepartmentOptions?: Array<{ value: number; label: string }>;
  roomOptions?: Array<{ value: number; label: string }>;
}

const AppointmentForm: React.FC<AppointmentFormProps> = ({
  newEntity,
  handleChange,
  handleDateChange,
  handleDropdownChange,
  errors = {},
  userOptions = [],
  staffOptions = [],
  procedureOptions = [],
  departmentOptions = [],
  subdepartmentOptions = [],
  roomOptions = [],
}) => {
  
  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "in_progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
    { value: "declined", label: "Declined" },
  ];

  const selectedItemTemplate = (option: any) => {
    return option?.label || 'Select an option';
  };

  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Description
        </label>
        <InputText
          id="description"
          placeholder="Appointment Description"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.description || ""}
          onChange={handleChange}
        />
        {errors.description && errors.description.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div>
        <label
          htmlFor="date"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Date and Time
        </label>
        <DatePicker
          id="date"
          value={newEntity.date}
          onChange={(e) => handleDateChange(e.value as Date)}
          showTime
          className="w-full"
        />
        {errors.date && errors.date.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div>
        <label
          htmlFor="status"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Status
        </label>
        <Dropdown
          id="status"
          options={statusOptions}
          value={statusOptions.find(option => option.value === newEntity.status)}
          onChange={(e) => handleDropdownChange('status', e.value.value)}
          optionLabel="label"
          placeholder="Select a Status"
          className="w-full"
          valueTemplate={selectedItemTemplate}
          itemTemplate={selectedItemTemplate}
        />
        {errors.status && errors.status.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div>
        <label
          htmlFor="code"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Code (Optional)
        </label>
        <InputText
          id="code"
          placeholder="Appointment Code"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.code || ""}
          onChange={handleChange}
        />
        {errors.code && errors.code.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div className="flex items-center">
        <input
          id="isCita"
          type="checkbox"
          checked={newEntity.isCita}
          onChange={(e) => {
            const event = {
              target: {
                id: 'isCita',
                value: e.target.checked
              }
            } as unknown as React.ChangeEvent<HTMLInputElement>;
            handleChange(event);
          }}
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
        <label htmlFor="isCita" className="ml-2 block text-sm text-gray-900">
          In-Person Appointment
        </label>
        {errors.isCita && errors.isCita.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div>
        <label
          htmlFor="user"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          User
        </label>
        <Dropdown
          id="user"
          options={userOptions}
          value={userOptions.find(option => option.value === newEntity.user)}
          onChange={(e) => handleDropdownChange('user', e.value.value)}
          optionLabel="label"
          placeholder="Select a User"
          className="w-full"
          valueTemplate={selectedItemTemplate}
          itemTemplate={selectedItemTemplate}
        />
        {errors.user && errors.user.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div>
        <label
          htmlFor="staff"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Staff
        </label>
        <Dropdown
          id="staff"
          options={staffOptions}
          value={staffOptions.find(option => option.value === newEntity.staff)}
          onChange={(e) => handleDropdownChange('staff', e.value?.value)}
          optionLabel="label"
          placeholder="Select a Staff Member"
          className="w-full"
          valueTemplate={selectedItemTemplate}
          itemTemplate={selectedItemTemplate}
        />
        {errors.staff && errors.staff.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div>
        <label
          htmlFor="procedure"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Procedure
        </label>
        <Dropdown
          id="procedure"
          options={procedureOptions}
          value={procedureOptions.find(option => option.value === newEntity.procedure)}
          onChange={(e) => handleDropdownChange('procedure', e.value.value)}
          optionLabel="label"
          placeholder="Select a Procedure"
          className="w-full"
          valueTemplate={selectedItemTemplate}
          itemTemplate={selectedItemTemplate}
        />
        {errors.procedure && errors.procedure.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div>
        <label
          htmlFor="department"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Department
        </label>
        <Dropdown
          id="department"
          options={departmentOptions}
          value={departmentOptions.find(option => option.value === newEntity.department)}
          onChange={(e) => handleDropdownChange('department', e.value.value)}
          optionLabel="label"
          placeholder="Select a Department"
          className="w-full"
          valueTemplate={selectedItemTemplate}
          itemTemplate={selectedItemTemplate}
        />
        {errors.department && errors.department.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div>
        <label
          htmlFor="subdepartment"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Subdepartment
        </label>
        <Dropdown
          id="subdepartment"
          options={subdepartmentOptions}
          value={subdepartmentOptions.find(option => option.value === newEntity.subdepartment)}
          onChange={(e) => handleDropdownChange('subdepartment', e.value.value)}
          optionLabel="label"
          placeholder="Select a Subdepartment"
          className="w-full"
          valueTemplate={selectedItemTemplate}
          itemTemplate={selectedItemTemplate}
        />
        {errors.subdepartment && errors.subdepartment.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>

      <div>
        <label
          htmlFor="room"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Room
        </label>
        <Dropdown
          id="room"
          options={roomOptions}
          value={roomOptions.find(option => option.value === newEntity.room)}
          onChange={(e) => handleDropdownChange('room', e.value.value)}
          optionLabel="label"
          placeholder="Select a Room"
          className="w-full"
          valueTemplate={selectedItemTemplate}
          itemTemplate={selectedItemTemplate}
        />
        {errors.room && errors.room.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small>
        ))}
      </div>
    </div>
  );
};

export default AppointmentForm;