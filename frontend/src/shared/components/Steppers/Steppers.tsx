import React, { useRef, ReactNode } from "react";
import { Stepper } from "primereact/stepper";
import { StepperPanel } from "primereact/stepperpanel";
import CustomButton from "../Button/Button";

export interface StepItem {
  header: string;
  content: ReactNode;
  hideBackButton?: boolean;
  hideNextButton?: boolean;
  backButtonLabel?: string;
  nextButtonLabel?: string;
  onNext?: () => void;
  onBack?: () => void;
}

interface CustomStepperProps {
  steps: StepItem[];
  orientation?: "horizontal" | "vertical";
  className?: string;
  style?: React.CSSProperties;
}

const CustomStepper: React.FC<CustomStepperProps> = ({
  steps,
  orientation = "vertical",
  className = "",
  style = {},
}) => {
  const stepperRef = useRef(null);

  const handleNext = (step: StepItem) => {
    if (step.onNext) {
      step.onNext();
    }
    stepperRef.current?.nextCallback();
  };

  const handleBack = (step: StepItem) => {
    if (step.onBack) {
      step.onBack();
    }
    stepperRef.current?.prevCallback();
  };


  return (
    <div className={`flex flex-column ${className}`}>	
      <Stepper ref={stepperRef} orientation={orientation} style={style}
       >
        {steps.map((step, index) => (
          <StepperPanel key={index} header={step.header}  pt={{ 
            separator: { 
              className: orientation === "vertical" 
              ? "color-gray-200 border-1 border-solid border-gray-200 ml-4" 
              : "hidden"    
            },
           title: {
              className: " font-semibold text-gray-800 ml-2 text-lg", 
            },
          }}
          >
            <div className="flex flex-column">{step.content}</div>
            <div className="flex py-4 gap-2">
              {!step.hideBackButton && index > 0 && (
                <CustomButton
                  label={step.backButtonLabel || "Back"}
                  severity="secondary"
                  icon="pi pi-arrow-left"
                  onClick={() => handleBack(step)}
                  className="px-5 py-2 rounded-xl hover:bg-gray-200 text-gray-800"
                />
              )}
              {!step.hideNextButton && index < steps.length - 1 && (
                <CustomButton
                  label={step.nextButtonLabel || "Next"}
                  icon="pi pi-arrow-right"
                  iconPos="right"
                  onClick={() => handleNext(step)}
                  className="px-5 py-2 rounded-xl hover:bg-gray-200 text-gray-800 bg"
                />
              )}
            </div>
          </StepperPanel>
        ))}
      </Stepper>
    </div>
  );
};

export default CustomStepper;
