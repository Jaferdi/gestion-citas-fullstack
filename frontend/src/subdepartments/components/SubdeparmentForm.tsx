// src/subdepartments/components/SubDepartmentForm.tsx
import React from "react";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import InputText from "@/shared/components/InputText/InputText";
import { Dropdown, DropdownChangeEvent } from "primereact/dropdown";
import { departmentOptionTemplate } from "@/shared/templates/OptionTemplates";

interface SubDepartmentFormProps {
  newEntity: SubDepartment;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleDepartmentChange: (e: DropdownChangeEvent) => void;
  departments: Department[];
  errors?: Record<string, string[]>; 
}

const SubDepartmentForm: React.FC<SubDepartmentFormProps> = ({
  newEntity,
  handleChange,
  handleDepartmentChange,
  departments,
  errors = {},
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
          placeholder="Department Name"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.name}
          onChange={handleChange}
        />
         {errors.name && errors.name.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
        ))}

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
          value={newEntity.description}
          onChange={handleChange}
        />
          {errors.description && errors.description.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
          ))}
      </div>

      <div>
        <label
          htmlFor="phoneNumber"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Phone Number
        </label>
        <InputText
          id="phoneNumber"
          placeholder="Phone Number"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.phoneNumber}
          onChange={handleChange}
        />
          {errors.phoneNumber && errors.phoneNumber.map((error, index) => (
            <small key={index} className="text-red-500 block mt-1">{error}</small> //hacer foreach para mostrar todos los errores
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
    </div>
  );
};

export default SubDepartmentForm;