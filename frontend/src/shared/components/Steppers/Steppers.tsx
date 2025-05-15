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
  nextButtonDisabled?: boolean;
}

interface CustomStepperProps {
  steps: StepItem[];
  orientation?: "horizontal" | "vertical";
  className?: string;
  style?: React.CSSProperties;
  nextButtonDisabled?: boolean;
}

const CustomStepper: React.FC<CustomStepperProps> = ({
  steps,
  orientation = "vertical",
  className = "",
  style = {},
}) => {
  const stepperRef = useRef(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const handleBack = (step: StepItem) => {
    if (step.onBack) {
      step.onBack();
    }
    setActiveIndex(activeIndex - 1);
    stepperRef.current?.prevCallback();
  };

  const nextStep = () => {
    if (steps[activeIndex].onNext) {
      steps[activeIndex].onNext();
    }

    if (activeIndex < steps.length - 1) {
      setActiveIndex(activeIndex + 1);
      stepperRef.current?.nextCallback();
    }
  };

  return (
    <div className={`flex flex-column ${className}`}>
      <Stepper
        linear={true}
        ref={stepperRef}
        orientation={orientation}
        style={style}
        activeStep={activeIndex}
      >
        {steps.map((step, index) => (
          <StepperPanel
            key={index}
            header={step.header}
            pt={{
              separator: {
                className:
                  orientation === "vertical"
                    ? "color-gray-200 border-1 border-solid border-gray-200 ml-4"
                    : "hidden",
              },
              title: {
                className: " font-semibold text-gray-800 ml-2 text-lg",
              },
              transition: {
                timeout: 300,
                enterFromClass: "fade-in",
                enterActiveClass: "transition-all transition-duration-300",
                leaveToClass: "fade-out",
                leaveActiveClass: "transition-all transition-duration-300",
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
              {!step.hideNextButton && (
                <CustomButton
                  label={activeIndex === steps.length - 1 ? "Finish" : "Next"}
                  icon="pi pi-arrow-right"
                  iconPos="right"
                  onClick={nextStep}
                  disabled={step.nextButtonDisabled}
                  className={
                    step.nextButtonDisabled
                      ? "p-button-secondary opacity-50 px-5 py-2 rounded-xl hover:bg-gray-200 text-gray-800"
                      : "p-button-primary px-5 py-2 rounded-xl hover:bg-gray-200 text-gray-800"
                  }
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
