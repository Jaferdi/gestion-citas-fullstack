import React from "react";
import InputText from "@/shared/components/InputText/InputText";
import { Appointment } from "@/domain/entities/Appointments";
import { Calendar as DatePicker } from "primereact/calendar";
import { Dropdown, DropdownChangeEvent } from "primereact/dropdown";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Staff } from "@/domain/entities/StaffEntity";
import { Room } from "@/domain/entities/RoomEntity";
import {
  departmentOptionTemplate,
  procedureOptionTemplate,
  userOptionTemplate,
  roomOptionTemplate,
  subDepartmentOptionTemplate,
  staffOptionTemplate,
} from "@/shared/templates/OptionTemplates";

interface AppointmentFormProps {
  newEntity: Appointment;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleDropdownChange: (e: DropdownChangeEvent) => void;
  errors?: Record<string, string[]>;
  userOptions?: UsersEntity[];
  staffOptions?: Staff[];
  procedureOptions?: Procedures[];
  departmentsOptions?: Department[];
  subdepartmentOptions?: SubDepartment[];
  roomOptions?: Room[];
}

const AppointmentForm: React.FC<AppointmentFormProps> = ({
  newEntity,
  handleChange,
  handleDropdownChange,
  errors = {},
  userOptions = [],
  staffOptions = [],
  procedureOptions = [],
  departmentsOptions = [],
  subdepartmentOptions = [],
  roomOptions = [],
}) => {
  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "in_progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
    { value: "declined", label: "Declined" },
  ];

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
        {errors.description &&
          errors.description.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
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
          onChange={handleDropdownChange}
          showTime
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
        {errors.date &&
          errors.date.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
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
          value={statusOptions.find(
            (option) => option.value === newEntity.status
          )}
          onChange={handleDropdownChange}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a Status"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          itemTemplate={departmentOptionTemplate}
        />
        {errors.status &&
          errors.status.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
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
                id: "isCita",
                value: e.target.checked,
              },
            } as unknown as React.ChangeEvent<HTMLInputElement>;
            handleChange(event);
          }}
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
        <label htmlFor="isCita" className="ml-2 block text-sm text-gray-900">
          In-Person Appointment
        </label>
        {errors.isCita &&
          errors.isCita.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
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
          value={newEntity.user}
          onChange={handleDropdownChange}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a User"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          itemTemplate={userOptionTemplate}
        />
        {errors.user &&
          errors.user.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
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
          value={newEntity.staff}
          onChange={handleDropdownChange}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a Staff Member"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          itemTemplate={staffOptionTemplate}
        />
        {errors.staff &&
          errors.staff.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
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
          value={newEntity.procedure}
          onChange={handleDropdownChange}
          optionLabel="title"
          optionValue="id"
          placeholder="Select a Procedure"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          itemTemplate={procedureOptionTemplate}
        />
        {errors.procedure &&
          errors.procedure.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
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
          options={departmentsOptions}
          value={newEntity.department}
          onChange={handleDropdownChange}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a Department"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          itemTemplate={departmentOptionTemplate}
        />
        {errors.department &&
          errors.department.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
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
          value={newEntity.subdepartment}
          onChange={handleDropdownChange}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a Subdepartment"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          itemTemplate={subDepartmentOptionTemplate}
        />
        {errors.subdepartment &&
          errors.subdepartment.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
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
          value={newEntity.room}
          onChange={handleDropdownChange}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a Room"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          itemTemplate={roomOptionTemplate}
        />
        {errors.room &&
          errors.room.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
          ))}
      </div>
    </div>
  );
};

export default AppointmentForm;
