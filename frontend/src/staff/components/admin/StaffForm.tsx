import React from "react";
import InputText from "@/shared/components/InputText/InputText";
import { Staff } from "@/domain/entities/StaffEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Room } from "@/domain/entities/RoomEntity";
import { Calendar } from "primereact/calendar";
import { Dropdown, DropdownChangeEvent } from "primereact/dropdown";
import { MultiSelect } from "primereact/multiselect";
import {
  departmentOptionTemplate,
  subDepartmentOptionTemplate,
} from "@/shared/templates/OptionTemplates";

interface StaffFormProps {
  newEntity: Staff;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  departments: Department[];
  subDepartments: SubDepartment[];
  rooms: Room[];
  handleDepartmentChange: (e: DropdownChangeEvent) => void;
  handleSubDepartmentChange: (e: DropdownChangeEvent) => void;
  handleRoomChange: (e: DropdownChangeEvent) => void;
  setNewEntity: React.Dispatch<React.SetStateAction<Staff>>;
  errors?: Record<string, string[]>; // Optional errors prop for validation messages
}

const StaffForm: React.FC<StaffFormProps> = ({
  newEntity,
  handleChange,
  departments,
  subDepartments,
  rooms,
  handleDepartmentChange,
  handleSubDepartmentChange,
  handleRoomChange,
  setNewEntity,
  errors = {},
}) => {
  const formatTime = (date: Date) => {
    if (date instanceof Date && !isNaN(date.getTime())) {
      const hours = date.getHours().toString().padStart(2, "0");
      const minutes = date.getMinutes().toString().padStart(2, "0");
      const seconds = date.getSeconds().toString().padStart(2, "0");
      return `${hours}:${minutes}:${seconds}`;
    }
    return "";
  };
  const [showPassword, setShowPassword] = React.useState(false);
  return (
    <div className="space-y-4">
      <div>
        <InputText
          id="name"
          placeholder="Name"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.name}
          onChange={handleChange}
        />
        {errors.name &&
          errors.name.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
          ))}
      </div>

      <div>
        <InputText
          id="position"
          placeholder="Position"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.position}
          onChange={handleChange}
        />
        {errors.position &&
          errors.position.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
          ))}
      </div>

      <div>
        <InputText
          id="email"
          placeholder="Email"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.email}
          onChange={handleChange}
        />
        {errors.email &&
          errors.email.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
          ))}
      </div>

      <div>
        <InputText
          id="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.password}
          onChange={handleChange}
        />
        {errors.password &&
          errors.password.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
          ))}
      </div>

      <div>
        <InputText
          id="phoneNumber"
          placeholder="Phone Number"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.phoneNumber}
          onChange={handleChange}
        />
        {errors.phoneNumber &&
          errors.phoneNumber.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">
              {error}
            </small>
          ))}
      </div>

      <div>
        <InputText
          id="photo"
          placeholder="Photo URL"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.photo}
          onChange={handleChange}
        />
      </div>

      <Calendar
        id="startTime"
        value={
          newEntity.startTime
            ? (() => {
                try {
                  const today = new Date();
                  const [hours, minutes, seconds] =
                    newEntity.startTime.split(":");
                  return new Date(
                    today.setHours(
                      parseInt(hours),
                      parseInt(minutes),
                      parseInt(seconds)
                    )
                  );
                } catch (e) {
                  console.error("Invalid time format", e);
                  return null;
                }
              })()
            : null
        }
        onChange={(e) => {
          const formattedStartTime = e.value
            ? formatTime(new Date(e.value))
            : "";
          setNewEntity((prev) => ({
            ...prev,
            startTime: formattedStartTime,
          }));
        }}
        showIcon
        timeOnly
        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
      />

      <div>
        <label
          htmlFor="endTime"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          End Time
        </label>
        <Calendar
          id="endTime"
          value={
            newEntity.endTime
              ? new Date(`1970-01-01T${newEntity.endTime}`)
              : null
          }
          onChange={(e) => {
            const formattedEndTime = e.value
              ? formatTime(new Date(e.value))
              : "";
            setNewEntity((prev) => ({
              ...prev,
              endTime: formattedEndTime,
            }));
          }}
          showIcon
          timeOnly
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>

      <div>
        <label
          htmlFor="workDays"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Work Days
        </label>
        <div className="grid grid-cols-2 gap-2">
          {[
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ].map((day) => (
            <div key={day} className="flex items-center">
              <input
                type="checkbox"
                id={day}
                value={day}
                checked={
                  Array.isArray(newEntity.workDays) &&
                  newEntity.workDays.includes(day)
                }
                onChange={(e) => {
                  const { checked, value } = e.target;
                  setNewEntity((prev) => ({
                    ...prev,
                    workDays: Array.isArray(prev.workDays)
                      ? checked
                        ? [...prev.workDays, value]
                        : prev.workDays.filter((d) => d !== value)
                      : checked
                        ? [value]
                        : [],
                  }));
                }}
                className="mr-2"
              />
              <label htmlFor={day} className="text-sm text-gray-700">
                {day}
              </label>
            </div>
          ))}
        </div>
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
          value={newEntity.department}
          options={departments}
          onChange={handleDepartmentChange}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a Department"
          itemTemplate={departmentOptionTemplate}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>

      <div>
        <label
          htmlFor="subdepartment"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          SubDepartment
        </label>
        <Dropdown
          id="subdepartment"
          value={newEntity.subdepartment}
          options={subDepartments}
          onChange={handleSubDepartmentChange}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a SubDepartment"
          itemTemplate={subDepartmentOptionTemplate}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>

      <div>
        <label
          htmlFor="rooms"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Rooms
        </label>
        <MultiSelect
          id="rooms"
          value={Array.isArray(newEntity.rooms) ? newEntity.rooms : []}
          placeholder="Select Rooms"
          onChange={handleRoomChange}
          options={rooms}
          optionLabel="name"
          optionValue="id"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>
    </div>
  );
};

export default StaffForm;
