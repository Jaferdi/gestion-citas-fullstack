"use client";
import { useEffect } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import Swal from "sweetalert2";

export const StaffAppointmentsTour = () => {
  const startTour = () => {
    const driverObj = driver({
      showProgress: true,
      animate: true,
      popoverClass: "driver-popover driverjs-theme",
      steps: [
        {
          element: "#list-appointment",
          popover: {
            title: " 📝 List of Appointments",
            description:
              "Here you'll find a list of all your scheduled appointments.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: "#detail-appointment",
          popover: {
            title: "ℹ️ Details Appointment",
            description:
              "Here you can view and manage the details of each appointment.",
            side: "bottom",
            align: "center",
          },
        },
      ],
      nextBtnText: "Next",
      prevBtnText: "Previous",
      doneBtnText: "Finish",
      onDestroyed: () => {
        localStorage.setItem("staffAppointmentsTourCompleted", "true");
      },
    });

    driverObj.drive();
  };
  const showTourConfirmation = () => {
    Swal.fire({
      title: "Would you like to see a guided tour?",
      text: "We'll show you the main features of the staff appointments dashboard",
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
        localStorage.setItem("staffAppointmentsTourCompleted", "true");
      }
    });
  };

  useEffect(() => {
    const tourCompleted = localStorage.getItem("staffAppointmentsTourCompleted");
    if (!tourCompleted) {
      const timer = setTimeout(() => {
        showTourConfirmation();
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  return null;
};

export default StaffAppointmentsTour;
