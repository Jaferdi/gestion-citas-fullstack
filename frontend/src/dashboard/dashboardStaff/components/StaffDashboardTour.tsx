"use client";
import { useEffect } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import Swal from "sweetalert2";

export const StaffDashboardTour = () => {
  const startTour = () => {
    const driverObj = driver({
      showProgress: true,
      animate: true,
      popoverClass: "driver-popover driverjs-theme",
      steps: [
        {
          element: "#welcome-section",
          popover: {
            title: "👋 Welcome",
            description:
              "Here you'll find a personalized welcome message with your name and the current date.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#staff-portal-title",
          popover: {
            title: "🏢 Staff Portal",
            description:
              "This is the main page for managing your tasks as a staff member.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: "#appointments-card",
          popover: {
            title: "📅 Appointment Management",
            description:
              "From here you can access all your scheduled appointments. You can view, manage, and track them.",
            side: "left",
            align: "center",
          },
        },
        {
          element: "#calendar-card",
          popover: {
            title: "🗓️ Staff Calendar",
            description:
              "Check your work schedule and manage your availability from this section.",
            side: "right",
            align: "center",
          },
        },
      ],
      nextBtnText: "Next",
      prevBtnText: "Previous",
      doneBtnText: "Finish",
      onDestroyed: () => {
        localStorage.setItem("staffDashboardTourCompleted", "true");
      },
    });

    driverObj.drive();
  };
  const showTourConfirmation = () => {
    Swal.fire({
      title: "Would you like to see a guided tour?",
      text: "We'll show you the main features of the staff dashboard",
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
        localStorage.setItem("staffDashboardTourCompleted", "true");
      }
    });
  };

  useEffect(() => {
    const tourCompleted = localStorage.getItem("staffDashboardTourCompleted");
    if (!tourCompleted) {
      const timer = setTimeout(() => {
        showTourConfirmation();
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  return null;
};

export default StaffDashboardTour;
