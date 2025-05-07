import React from "react";
import InputText from "@/shared/components/InputText/InputText";
import { Dropdown } from "primereact/dropdown";
import { Office } from "@/domain/entities/OfficesEntity";
import { Location } from "@/domain/entities/LocationEntity";
import { Department } from "@/domain/entities/DepartmentEntity";

interface OfficeFormProps {
  newEntity: Office;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  locations: Location[];
  departments: Department[];
  setNewEntity: React.Dispatch<React.SetStateAction<Office>>;
  error?: string;
}

const OfficeForm: React.FC<OfficeFormProps> = ({
  newEntity,
  handleChange,
  locations,
  departments,
  setNewEntity,
  error,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Name
        </label>
        <InputText
          id="name"
          placeholder="Office Name"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.name || ""}
          onChange={handleChange}
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Description
        </label>
        <InputText
          id="description"
          placeholder="Description"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.description || ""}
          onChange={handleChange}
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Phone
        </label>
        <InputText
          id="phone"
          placeholder="Phone Number"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.phone || ""}
          onChange={handleChange}
        />
      </div>

      <div>
        <label
          htmlFor="floor"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Floor
        </label>
        <InputText
          id="floor"
          placeholder="Floor"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.floor || ""}
          onChange={handleChange}
        />
      </div>

      <div>
        <label
          htmlFor="location"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Location
        </label>
        {error && <div className="text-red-500 text-sm mb-1">{error}</div>}
        <Dropdown
          id="location"
          value={newEntity.location}
          options={locations}
          onChange={(e) => {
            setNewEntity((prev) => ({
              ...prev,
              location: e.value,
            }));
          }}
          optionLabel="name"
          optionValue="id"
          placeholder="Select Location"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>

      <div>
        <label
          htmlFor="department"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Department
        </label>
        {error && <div className="text-red-500 text-sm mb-1">{error}</div>}
        <Dropdown
          id="department"
          value={newEntity.department}
          options={departments}
          onChange={(e) => {
            setNewEntity((prev) => ({
              ...prev,
              department: e.value,
            }));
          }}
          optionLabel="name"
          optionValue="id"
          placeholder="Select Department"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>
    </div>
  );
};

export default OfficeForm;