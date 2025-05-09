import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { AutoComplete } from "primereact/autocomplete";
import CustomStepper, { StepItem } from "@/shared/components/Steppers/Steppers";
import { Appointment } from "@/domain/entities/Appointments";
import { UsersEntity } from "@/domain/entities/UsersEntity";
import { Department } from "@/domain/entities/DepartmentEntity";
import { SubDepartment } from "@/domain/entities/SubdepartmentEntity";
import { Procedures } from "@/domain/entities/ProceduresEntity";

interface SteppedAppointmentFormProps {
  newEntity?: Appointment;
  users?: UsersEntity | any;
  errors?: Record<string, string[]>;
  departments?: Department[];
  subdepartments?: SubDepartment[];
  procedure?: Procedures[];
  selectedDepartment?: Department | null;
  selectedSubDepartment?: SubDepartment | null;
  selectedProcedure?: Procedures | null;
  handleDepartmentChange?: (e: any) => void;
  handleSubDepartmentChange?: (e: any) => void;
  handleProcedureChange?: (e: any) => void;
}

const SteppedAppointmentForm: React.FC<SteppedAppointmentFormProps> = ({
  newEntity,
  users,
  errors = {},
  departments = [],
  subdepartments = [],
  procedure = [],
  selectedDepartment,
  selectedSubDepartment,
  selectedProcedure,
  handleDepartmentChange,
  handleSubDepartmentChange,
  handleProcedureChange,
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
  }

  const userInformationStep = (
    <div className="flex flex-col space-y-6 p-4 bg-white rounded-lg shadow-sm">
      <div className="border-b pb-3">
        <h3 className="text-xl font-semibold text-gray-800">
          User Information
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-gray-700">
            User Name
          </label>
          <InputText
            id="name"
            value={user.firstname ?? ""}
            disabled
            className="p-2 bg-gray-50 border border-gray-200 rounded-md"
          />
        </div>

        <div className="flex flex-col space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">
            Email
          </label>
          <InputText
            id="email"
            value={user.email ?? ""}
            disabled
            className="p-2 bg-gray-50 border border-gray-200 rounded-md"
          />
        </div>

        <div className="flex flex-col space-y-2">
          <label
            htmlFor="phoneNumber"
            className="text-sm font-medium text-gray-700"
          >
            Phone Number
          </label>
          <InputText
            id="phoneNumber"
            value={user.phoneNumber ?? ""}
            disabled
            className="p-2 bg-gray-50 border border-gray-200 rounded-md"
          />
        </div>
        <div className="flex flex-col space-y-2">
          <label htmlFor="dni" className="text-sm font-medium text-gray-700">
            Dni
          </label>
          <InputText
            id="dni"
            value={user.dni ?? ""}
            disabled
            className="p-2 bg-gray-50 border border-gray-200 rounded-md"
          />
        </div>
      </div>
    </div>
  );

  const ProcedureInformationStep = (
    <div className="flex flex-col space-y-6 p-4 bg-white rounded-lg shadow-sm">
      <div className="border-b pb-3">
        <h3 className="text-xl font-semibold text-gray-800">
          Procedure Information
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-2">
          <label
            htmlFor="department"
            className="text-sm font-medium text-gray-700"
          >
            Department
          </label>
          <div className="p-fluid">
            <AutoComplete
              id="department"
              field="name"
              value={selectedDepartment}
              suggestions={filteredDepartments}
              completeMethod={searchDepartments}
              onChange={handleDepartmentChange}
              dropdown
              placeholder="Select a department"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          {errors.department && (
            <small className="text-red-500">{errors.department[0]}</small>
          )}
        </div>

        <div className="flex flex-col space-y-2">
          <label
            htmlFor="subdepartment"
            className="text-sm font-medium text-gray-700"
          >
            Subdepartment
          </label>
          <div className="p-fluid">
            <AutoComplete
              id="subdepartment"
              field="name"
              value={selectedSubDepartment}
              suggestions={filteredSubDepartments}
              completeMethod={searchSubDepartments}
              onChange={handleSubDepartmentChange}
              dropdown
              placeholder="Select a subdepartment"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              disabled={!selectedDepartment || subdepartments.length === 0}
            />
          </div>
          {errors.subdepartment && (
            <small className="text-red-500">{errors.subdepartment[0]}</small>
          )}
        </div>

        <div className="flex flex-col space-y-2">
          <label
            htmlFor="procedures"
            className="text-sm font-medium text-gray-700"
          >
            Procedures
          </label>
          <div className="p-fluid">
            <AutoComplete
              id="procedures"
              field="title"
              value={selectedProcedure}
              suggestions={filteredProcedures}
              completeMethod={searchProcedures}
              onChange={handleProcedureChange}
              dropdown
              placeholder="Select a Procedure"
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              disabled={!procedure || procedure.length === 0}
            />
          </div>
          {errors.procedure && (
            <small className="text-red-500">{errors.procedure[0]}</small>
          )}
        </div>
      </div>
    </div>
  );

  const steps: StepItem[] = [
    {
      header: "User Details",
      content: userInformationStep,
      hideBackButton: true,
    },
    {
      header: "Procedure Selection",
      content: ProcedureInformationStep,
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
