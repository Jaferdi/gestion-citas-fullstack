"use client";
import { useEffect, useState } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import Swal from "sweetalert2";
import CustomButton from "@/shared/components/Button/Button";

export const UserDashboardTour = () => {
  const [isTourActive, setIsTourActive] = useState(false);
  const startTour = () => {
    if (isTourActive) return;
    setIsTourActive(true);
    const driverObj = driver({
      showProgress: true,
      animate: true,
      popoverClass: "driver-popover driverjs-theme",
      steps: [
        {
          element: ".home-button",
          popover: {
            title: "🏠 Home",
            description:
              "This button takes you back to the main dashboard.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: ".notifications-bell",
          popover: {
            title: "🔔 Notifications",
            description: "Here you'll find all your notifications.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: ".logout-button",
          popover: {
            title: "🔒 Logout",
            description:
              "Here you'll find the option to log out of your account.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#request-procedure-card",
          popover: {
            title: "📋 Request Procedures",
            description:
              "You can create new requests.",
            side: "left",
            align: "center",
          },
        },
        {
          element: "#check-appointments-card",
          popover: {
            title: "📅 Check Appointments",
            description:
              "Check your scheduled appointments and manage them.",
            side: "right",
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
      },
    });

    driverObj.drive();
  };
  const showTourConfirmation = () => {
    Swal.fire({
      title: "Would you like to see a guided tour?",
      text: "We'll show you the main features of the user dashboard",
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
      const timer = setTimeout(() => {
        showTourConfirmation();
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <CustomButton
      onClick={startTour}
      className="guide-button fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3 shadow-lg z-50 flex items-center justify-center transition-all duration-300 hover:scale-110"
      style={{ width: "50px", height: "50px" }}
      disabled={isTourActive}
    >
      <i className="pi pi-question-circle text-2xl"></i>
    </CustomButton>
  );
};

export default UserDashboardTour;
