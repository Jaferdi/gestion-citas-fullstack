"use client";
import { useEffect, useState } from "react";
import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import Swal from "sweetalert2";
import CustomButton from "@/shared/components/Button/Button";

export const StaffCalendarTour = () => {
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
          element: ".calendar-wrapper",
          popover: {
            title: "📅 Calendar of Appointments",
            description:
              "Here you'll find a calendar view of all your scheduled appointments.",
            side: "bottom",
            align: "start",
          },
        },
        {
          element: ".view-appointment-history",
          popover: {
            title: "🔄 View Appointment History",
            description:
              "Use this button to view the history of appointments for this staff member.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: "#available-slots",
          popover: {
            title: "⏰ Available Time Slots",
            description:
              "Here you can view the available time slots and manage them for each appointment.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: "#available-slots .bg-red-500",
          popover: {
            title: "👆 Try Clicking a Time Slot",
            description:
              "Now, click on this available time slot (red button) to see what happens when you select a time.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: "#appointment-details-calendar",
          popover: {
            title: "📋 Appointment Details",
            description:
              "View details, including patient information and change status.",
            side: "bottom",
            align: "center",
          },
        },
        {
          element: "#change-status-button",
          popover: {
            title: "🔄 Change Appointment Status",
            description:
              "You can change the status of an appointment here, such as marking it as completed or cancelled.",
            side: "bottom",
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
        localStorage.setItem("staffCalendarTourCompleted", "true");
        setIsTourActive(false);
      },
    });

    driverObj.drive();
  };
  const showTourConfirmation = () => {
    Swal.fire({
      title: "Would you like to see a guided tour?",
      text: "We'll show you the main features of the staff calendar",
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
        localStorage.setItem("staffCalendarTourCompleted", "true");
      }
    });
  };

  useEffect(() => {
    const tourCompleted = localStorage.getItem("staffCalendarTourCompleted");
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

export default StaffCalendarTour;
