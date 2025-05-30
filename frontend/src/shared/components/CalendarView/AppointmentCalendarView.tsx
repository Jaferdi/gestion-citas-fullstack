import React, { useState, useMemo, useEffect } from "react";
import { Calendar } from "primereact/calendar";
import CustomButton from "@/shared/components/Button/Button";
import { Appointment } from "@/domain/entities/Appointments";
import { Procedures } from "@/domain/entities/ProceduresEntity";

interface AppointmentCalendarViewProps {
  appointments: Appointment[];
  onViewDetails: (appointment: Appointment) => void;
  onCancelAppointment: (appointmentId: number | string) => void;
  formatDate: (date: Date | string) => string;
  title?: string;
  selectedCalendarDate: Date | null;
  setSelectedCalendarDate: (date: Date | null) => void;
}

const AppointmentCalendarView: React.FC<AppointmentCalendarViewProps> = ({
  appointments,
  onViewDetails,
  onCancelAppointment,
  formatDate,
  title = "Appointments for selected day",
  selectedCalendarDate,
  setSelectedCalendarDate,
}) => {
  const appointmentDates = useMemo(() => {
    const dates: Record<string, boolean> = {};
    appointments.forEach((app) => {
      const appDate = new Date(app.date);
      const dateKey = `${appDate.getFullYear()}-${appDate.getMonth()}-${appDate.getDate()}`;
      dates[dateKey] = true;
    });
    return dates;
  }, [appointments]);

  const appointmentsForSelectedDate = useMemo(() => {
    if (!selectedCalendarDate) return [];
    return appointments.filter((app) => {
      const appDate = new Date(app.date);
      return (
        appDate.getFullYear() === selectedCalendarDate.getFullYear() &&
        appDate.getMonth() === selectedCalendarDate.getMonth() &&
        appDate.getDate() === selectedCalendarDate.getDate()
      );
    });
  }, [appointments, selectedCalendarDate]);
  const dateTemplate = (date: any) => {
    const currentDate = new Date();
    const calendarDate = new Date(date.year, date.month, date.day);
    const isToday =
      currentDate.getDate() === date.day &&
      currentDate.getMonth() === date.month &&
      currentDate.getFullYear() === date.year;

    const dateKey = `${date.year}-${date.month}-${date.day}`;
    const hasAppointment = appointmentDates[dateKey];

    let bgClass = "bg-white text-gray-700";

    if (isToday) {
      bgClass = "text-gray-700 border-2 border-gray-500 scale-105";
    } else if (hasAppointment) {
      bgClass =
        calendarDate > currentDate
          ? "bg-yellow-100 text-yellow-700 scale-105"
          : "bg-gray-100 text-gray-700 scale-105";
    }

    return (
      <div
        className={`relative w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center font-semibold
        ${bgClass} rounded-full hover:bg-blue-200 cursor-pointer`}
      >
        {date.day}
      </div>
    );
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 mb-8">
      <div className="w-fit flex flex-col items-center">
        <div className="mb-4 text-center">
          <h3 className="text-xl font-bold text-blue-500 flex items-center justify-center gap-2">
            <i className="pi pi-calendar text-2xl"></i> Calendar View
          </h3>
          <p className="text-gray-500 text-sm">
            Select a day to see your appointments
          </p>
        </div>
        <div id="appointment-calendar-history-view" className="rounded-2xl shadow-lg bg-white p-2 sm:p-4 w-full sm:w-auto items-center max-w-full overflow-auto">
          <Calendar
            value={selectedCalendarDate}
            onChange={(e) => setSelectedCalendarDate(e.value as Date)}
            inline
            className="w-full max-w-full custom-calendar"
            dateTemplate={dateTemplate}
          />
        </div>
      </div>
      <div id="appointment-details-view" className="flex-1 flex-grow">
        <h3 className="text-lg font-semibold mb-2 text-gray-700 flex items-center gap-2">
          <i className="pi pi-list text-blue-500"></i> {title}
        </h3>
        <div className="rounded-xl border border-gray-200 bg-white shadow p-4 min-h-[120px]">
          {selectedCalendarDate ? (
            appointmentsForSelectedDate.length > 0 ? (
              <ul className="space-y-3 max-h-[350px] overflow-y-auto pr-1 custom-scrollbar">
                {appointmentsForSelectedDate.map((app) => (
                  <li
                    key={app.id}
                    className="border border-gray-200 rounded-lg p-3 flex flex-col gap-1 shadow-sm hover:shadow-md transition-all"
                  >
                    <span className="font-medium text-blue-500 flex items-center gap-2">
                      <i className="pi pi-calendar"></i>
                      {typeof app.procedure === "object" &&
                      app.procedure !== null
                        ? (app.procedure as Procedures).title
                        : "Untitled Procedure"}
                    </span>
                    <span className="text-lg text-black">
                      {formatDate(app.date)}
                    </span>
                    <span className="text-xs text-gray-600">
                      {app.description}
                    </span>
                    <div
                      className={`flex items-center px-3 py-1.5 rounded-full text-xs font-medium w-24 ${
                        app.status === "in_progress"
                          ? "bg-blue-100 text-blue-800"
                          : app.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : app.status === "declined"
                              ? "bg-red-100 text-red-800"
                              : app.status === "pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      <i
                        className={`mr-1.5 ${
                          app.status === "in_progress"
                            ? "pi pi-clock"
                            : app.status === "completed"
                              ? "pi pi-check-circle"
                              : app.status === "declined"
                                ? "pi pi-times-circle"
                                : app.status === "pending"
                                  ? "pi pi-hourglass"
                                  : "pi pi-question-circle"
                        }`}
                      ></i>
                      {app.status}
                    </div>
                    <div className="button-record-staff flex gap-2 mt-1">
                      <CustomButton
                        label="Details"
                        size="small"
                        onClick={() => onViewDetails(app)}
                      />
                      <CustomButton
                        label="Cancel"
                        size="small"
                        severity="danger"
                        onClick={() => onCancelAppointment(app.id)}
                        disabled={
                          app.status === "completed" ||
                          app.status === "declined"
                        }
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-gray-400 flex flex-col items-center gap-2 py-8">
                <i className="pi pi-calendar-times text-3xl text-red-300"></i>
                No appointments for this day.
              </div>
            )
          ) : (
            <div className="text-gray-400 flex flex-col items-center gap-2 py-8">
              <i className="pi pi-calendar text-3xl text-blue-500"></i>
              Select a date to see appointments.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentCalendarView;
