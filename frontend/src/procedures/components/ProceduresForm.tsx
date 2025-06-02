// src/procedures/components/ProcedureForm.tsx
import React from "react";
import { Procedures } from "@/domain/entities/ProceduresEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import InputText from "@/shared/components/InputText/InputText";
import { Dropdown, DropdownChangeEvent } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Chips } from "primereact/chips";
import {
  departmentOptionTemplate,
  subDepartmentOptionTemplate,
} from "@/shared/templates/OptionTemplates";

interface ProcedureFormProps {
  newEntity: Procedures;
  setNewEntity: React.Dispatch<React.SetStateAction<Procedures>>;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  departments: Department[];
  filteredSubDepartments: SubDepartment[];
  handleDepartmentChange: (e: DropdownChangeEvent) => void;
  handleSubDepartmentChange: (e: DropdownChangeEvent) => void;
  errors?: Record<string, string[]>; 
}

const ProcedureForm: React.FC<ProcedureFormProps> = ({
  newEntity,
  setNewEntity,
  handleChange,
  departments,
  filteredSubDepartments,
  handleDepartmentChange,
  handleSubDepartmentChange,
  errors = {},
}) => {
  return (
    <div className="space-y-4">
      <label
        htmlFor="title"
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        Title
      </label>
      <div>
        <InputText
          id="title"
          placeholder="Procedure Title"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.title}
          onChange={handleChange}
        />
        {errors.title && errors.title.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> // Display all errors
        ))}
      </div>
      
      <label
        htmlFor="description"
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        Description
      </label>
      <div>
        <InputText
          id="description"
          placeholder="Description"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.description}
          onChange={handleChange}
        />
        {errors.description && errors.description.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> // Display all errors
        ))}
      </div>

      <div>
        <label
          htmlFor="priority"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Priority
        </label>
        <Dropdown
          id="priority"
          value={newEntity.priority}
          options={[
            { label: "Low", value: "low" },
            { label: "Medium", value: "medium" },
            { label: "High", value: "high" },
          ]}
          onChange={(e) =>
            setNewEntity((prev) => ({
              ...prev,
              priority: e.value,
            }))
          }
          placeholder="Select Priority"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>
      
      <div>
        <label
          htmlFor="cost"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Cost
        </label>
      </div>
      <div>
        <InputNumber
          id="cost"
          placeholder="Cost"
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={newEntity.cost}
          onValueChange={(e) => {
            setNewEntity((prev) => ({
              ...prev,
              cost: e.value ?? 0,
            }));
          }}
          mode="decimal"
          minFractionDigits={2}
          maxFractionDigits={2}
        />
        {errors.cost && errors.cost.map((error, index) => (
          <small key={index} className="text-red-500 block mt-1">{error}</small> // Display all errors
        ))}
      </div>
      
      <div className="mb-3">
        <label
          htmlFor="requiredFiles"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Required Files
        </label>
        <div className="p-input-filled">
          <Chips
            id="requiredFiles"
            value={newEntity.requiredFiles}
            onChange={(e) => {
              const cleanedValues = e.value
                ? e.value.map((v) => v.trim()).filter((v) => v !== "")
                : [];

              setNewEntity((prev) => ({
                ...prev,
                requiredFiles: cleanedValues,
              }));
            }}
            className="w-full p-chips-custom boxShadowrounded-lg shadow-sm"
            max={10}
            separator=","
            allowDuplicate={false}
          />
        </div>
        <small className="text-gray-500 mt-1 block">
          Example: &quot;ID Card&quot;, &quot;Passport&quot;, &quot;Birth Certificate&quot; (press
          Enter or comma after each)
        </small>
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
          Subdepartment
        </label>
        <Dropdown
          id="subdepartment"
          value={newEntity.subdepartment}
          options={filteredSubDepartments}
          onChange={handleSubDepartmentChange}
          optionLabel="name"
          optionValue="id"
          placeholder="Select a Subdepartment"
          itemTemplate={subDepartmentOptionTemplate}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm"
        />
      </div>
    </div>
  );
};

export default ProcedureForm;