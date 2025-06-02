"use client";
import { useEffect, useState, useRef } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import Swal from "sweetalert2";
import CustomButton from "@/shared/components/Button/Button";

export const SteppedAppointmentTour = () => {
  const [isTourActive, setIsTourActive] = useState(false);
  const driverRef = useRef<any>(null);
  const buttonListenerRef = useRef<((event: MouseEvent) => void) | null>(null);

  const startTour = () => {
    if (isTourActive) return;
    setIsTourActive(true);

    const driverObj = driver({
      showProgress: true,
      animate: true,
      popoverClass: "driver-popover driverjs-theme",
      steps: [
        {
          element: ".userInformation-step",
          popover: {
            title: "👤 User Information",
            description: "This section contains your personal information.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: ".p-button-primary",
          popover: {
            title: "⏭️ Continue to Next Step",
            description:
              "Click this button to proceed to the next stage of your appointment creation.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: ".procedure-step",
          popover: {
            title: "📋 Procedure Selection and Relations",
            description: "Select the procedure for your appointment.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: ".p-button-primary",
          popover: {
            title: "⏭️ Continue to Next Step",
            description:
              "Click this button to proceed to the next stage of your appointment creation.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: ".location-step",
          popover: {
            title: "📍 Location Selection",
            description: "Select the location for your appointment.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: ".available-slots-staff",
          popover: {
            title: "🕒 Available Time Slots",
            description: "Select the available time slot for your appointment.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: ".upload-images",
          popover: {
            title: "📸 Upload Images",
            description: "Upload any relevant images for your appointment.",
            side: "bottom",
            align: "center",
          },
        },
          {
          element: ".create-appointments",
          popover: {
            title: "📅 Create Appointments",
            description: "Finalize all required data and create your appointment.",
            side: "left",
            align: "center",
          },
        },
        {
          element: ".guide-button",
          popover: {
            title: "📚 Tour Guide Button",
            description:
              "You can click this button anytime to restart the tour if you need help.",
            side: "left",
            align: "center",
          },
        },
      ],
      nextBtnText: "Next",
      prevBtnText: "Previous",
      doneBtnText: "Finish",
      onDestroyed: () => {
        localStorage.setItem("userDashboardTourCompleted", "true");
        setIsTourActive(false);
        if (buttonListenerRef.current) {
          document.removeEventListener("click", buttonListenerRef.current);
          buttonListenerRef.current = null;
        }
      },
    });
    driverRef.current = driverObj;
    driverObj.drive();

    const handleDocumentClick = (event: MouseEvent) => {
      if (!driverObj.isActive()) return;

      if (
        driverObj.getActiveIndex() === 1 ||
        driverObj.getActiveIndex() === 3
      ) {
        const target = event.target as HTMLElement;
        const isNextButton = target.closest(".p-button-primary");

        if (isNextButton) {
          setTimeout(() => {
            if (driverObj.isActive()) {
              driverObj.moveNext();
            }
          }, 500);
        }
      }
    };
    buttonListenerRef.current = handleDocumentClick;
    document.addEventListener("click", handleDocumentClick);
  };

  const restartTour = () => {
    if (driverRef.current) {
      driverRef.current.destroy();
      driverRef.current = null;
    }
    setTimeout(startTour, 100);
  };

  const showTourConfirmation = () => {
    Swal.fire({
      title: "Would you like to see a guided tour?",
      text: "We'll show you the main features of the appointment creation process",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, show tour",
      cancelButtonText: "No, thanks",
    }).then((result) => {
      if (result.isConfirmed) {
        startTour();
      } else {
        localStorage.setItem("userDashboardTourCompleted", "true");
      }
    });
  };

  useEffect(() => {
    const tourCompleted = localStorage.getItem("userDashboardTourCompleted");
    if (!tourCompleted) {
      const timer = setTimeout(showTourConfirmation, 1000);
      return () => clearTimeout(timer);
    }
    return () => {
      if (buttonListenerRef.current) {
        document.removeEventListener("click", buttonListenerRef.current);
        buttonListenerRef.current = null;
      }

      if (driverRef.current) {
        driverRef.current.destroy();
        driverRef.current = null;
      }
    };
  }, []);

  return (
    <CustomButton
      onClick={isTourActive ? restartTour : startTour}
      className="guide-button fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 shadow-lg z-50 flex items-center justify-center transition-all duration-300 hover:scale-110"
      style={{ width: "50px", height: "50px" }}
    >
      <i className="pi pi-question-circle text-2xl"></i>
    </CustomButton>
  );
};

export default SteppedAppointmentTour;
