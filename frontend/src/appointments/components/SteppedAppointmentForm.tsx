import React from "react";
import CustomStepper, { StepItem } from "@/shared/components/Steppers/Steppers";
import { Appointment } from "@/domain/entities/Appointments";
import InputText from "@/shared/components/InputText/InputText";

interface SteppedAppointmentFormProps {
  newEntity: Appointment;
  errors?: Record<string, string[]>;
}

const SteppedAppointmentForm: React.FC<SteppedAppointmentFormProps> = ({
  newEntity,
  errors = {},
}) => {
  const user = newEntity.user;

  const appointmentDetailsStep = (
    <div className="p-grid p-fluid">
      <div className="p-col-12 mb-3">
        <h3>User Information</h3>
      </div>

      <div className="p-col-12 p-md-6 mb-3">
        <label htmlFor="userName">User Name</label>
        <InputText
          id="name"
          value={typeof user === 'object' && user?.firstname || ""}
          disabled
        />
      </div>

      <div className="p-col-12 p-md-6 mb-3">
        <label htmlFor="userEmail">Email</label>
        <InputText
          id="email"
          value={typeof user === 'object' && user?.email || ""}
          disabled
        />
      </div>

      <div className="p-col-12 p-md-6 mb-3">
        <label htmlFor="userPhone">Phone Number</label>
        <InputText
          id="phoneNumber"
          value={typeof user === 'object' && user?.phoneNumber || ""}
          disabled
        />
      </div>
    </div>
  );

  const steps: StepItem[] = [
    {
      header: "User Details",
      content: appointmentDetailsStep,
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
