import React, { useRef, ReactNode } from "react";
import { Stepper } from 'primereact/stepper';
import { StepperPanel } from 'primereact/stepperpanel';
import { Button } from 'primereact/button';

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
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  style?: React.CSSProperties;
}

const CustomStepper: React.FC<CustomStepperProps> = ({
  steps,
  orientation = 'vertical',
  className = '',
  style = {}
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
    <div className={`custom-stepper ${className}`}>
      <Stepper
        ref={stepperRef}
        orientation={orientation}
        style={style}
      >
        {steps.map((step, index) => (
          <StepperPanel key={index} header={step.header}>
            <div className="flex flex-column">
              {step.content}
            </div>
            <div className="flex py-4 gap-2">
              {!step.hideBackButton && index > 0 && (
                <Button
                  label={step.backButtonLabel || "Back"}
                  severity="secondary"
                  icon="pi pi-arrow-left"
                  onClick={() => handleBack(step)}
                />
              )}
              {!step.hideNextButton && index < steps.length - 1 && (
                <Button
                  label={step.nextButtonLabel || "Next"}
                  icon="pi pi-arrow-right"
                  iconPos="right"
                  onClick={() => handleNext(step)}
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