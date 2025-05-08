import React from "react";
import CustomStepper, { StepItem } from "@/shared/components/Steppers/Steppers";
import { Appointment } from "@/domain/entities/Appointments";
import InputText from "@/shared/components/InputText/InputText";
import { UsersEntity } from "@/domain/entities/UsersEntity";

interface SteppedAppointmentFormProps {
  newEntity?: Appointment;
  users?: UsersEntity | any;
  errors?: Record<string, string[]>;
}

const SteppedAppointmentForm: React.FC<SteppedAppointmentFormProps> = ({
  newEntity,
  users,
  errors = {},
}) => {
  const user = users || (newEntity && newEntity.user) || {};

  const userInformationStep = (
    <div className="flex flex-col space-y-6 p-4 bg-white rounded-lg shadow-sm">
      <div className="border-b pb-3">
        <h3 className="text-xl font-semibold text-gray-800">User Information</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-gray-700">
            User Name
          </label>
          <InputText
            id="name"
            value={user.firstname}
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
            value={user.email}
            disabled
            className="p-2 bg-gray-50 border border-gray-200 rounded-md"
          />
        </div>

        <div className="flex flex-col space-y-2">
          <label htmlFor="phoneNumber" className="text-sm font-medium text-gray-700">
            Phone Number
          </label>
          <InputText
            id="phoneNumber"
            value={user.phoneNumber}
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
            value={user.dni}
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
        <h3 className="text-xl font-semibold text-gray-800">Procedure Information</h3>
      </div>
      {/* Add your procedure information fields here */}
    </div>
  );

  const steps: StepItem[] = [
    {
      header: "User Details",
      content: userInformationStep,
      hideBackButton: true
    },
  ];

  return (
    <CustomStepper 
      steps={steps} 
      orientation="vertical" 
      style={{ width: '100%' }}
    />
  );
};

export default SteppedAppointmentForm;