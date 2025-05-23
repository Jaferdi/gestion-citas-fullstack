"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useGetStaffAvailabilityByIdAndDate } from "@/appointments/hooks/useGetStaffAvailabilityByIdAndDate";
import { useGetAppointmentsStaffAvailabilityByMonth } from "@/appointments/hooks/useGetAppointmentsStaffAvaibilityByMonth";
import StaffCalendarView from "@/staff/components/StaffCalendarView";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { getUserDataFromToken } from "@/utils/getUserDataFromToken";
import AppointmentDetail from "@/staff/components/AppointmentDetails";
import { useChangeAppointmentStatus } from "@/appointments/hooks/useChangeStatus";
import { Appointment } from "@/domain/entities/Appointments";

export default function StaffCalendarContainer() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [staffId, setStaffId] = useState<number | null>(null);
  const [visibleYear, setVisibleYear] = useState(selectedDate.getFullYear());
  const [visibleMonth, setVisibleMonth] = useState(selectedDate.getMonth() + 1);
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [dialogVisible, setDialogVisible] = useState(false);

  const lastLoadedPeriod = useRef({ year: 0, month: 0 });
  const { changeAppointmentStatus } = useChangeAppointmentStatus();
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const userData = getUserDataFromToken();
    if (userData?.id) {
      setStaffId(userData.id);
    }
  }, []);

  const {
    staffData,
    loading: loadingDailyData,
    error: dailyError,
    fetchStaffAvailability,
  } = useGetStaffAvailabilityByIdAndDate();

  const {
    availabilityData: monthlyAvailability,
    loading: loadingMonthlyData,
    error: monthlyError,
    refreshAvailability: refreshMonthlyAvailability,
  } = useGetAppointmentsStaffAvailabilityByMonth(
    staffId || 0,
    visibleYear,
    visibleMonth
  );

  useEffect(() => {
    if (staffId) {
      fetchStaffAvailability(staffId, selectedDate);
    }
  }, [selectedDate, staffId]);

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
  };

  const handleMonthYearChange = useCallback((year: number, month: number) => {
    if (
      year !== lastLoadedPeriod.current.year ||
      month !== lastLoadedPeriod.current.month
    ) {
      lastLoadedPeriod.current = { year, month };
      setVisibleYear(year);
      setVisibleMonth(month);
      setSelectedDate(new Date(year, month - 1, 1));
    }
  }, []);
  const hasError = dailyError || monthlyError;
  const errorMessage = dailyError || monthlyError || "";

  const handleTimeSelect = (slot: any) => {
    if (slot.appointment) {
      setSelectedAppointment(slot.appointment);
      setDialogVisible(true);
    }
  };

  const handleStatusChange = async (status: Appointment["status"]) => {
    if (!selectedAppointment || !status) return;
    try {
      await changeAppointmentStatus(Number(selectedAppointment.id), status);
      refreshMonthlyAvailability();
      fetchStaffAvailability(staffId || 0, selectedDate);
      setDialogVisible(false);
      setSelectedAppointment(null);
    } catch (error) {
      console.error("Error changing appointment status:", error);
    }
  };

  useEffect(() => {
    if (!dialogVisible) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(event.target as Node)
      ) {
        setDialogVisible(false);
        setSelectedAppointment(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dialogVisible]);

  return (
    <div className="staff-calendar-container min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-lg">
      {hasError && (
        <Message
          severity="error"
          text={errorMessage}
          className="w-full mb-4 text-lg font-semibold"
          style={{ borderRadius: 8, background: "#ffeaea", color: "#b71c1c" }}
        />
      )}

      {loadingMonthlyData && loadingDailyData ? (
        <div className="flex flex-col justify-center items-center p-10">
          <ProgressSpinner style={{ width: 60, height: 60 }} />
          <span className="ml-2 text-blue-700 text-lg font-medium mt-4">
            Loading availability...
          </span>
        </div>
      ) : staffData ? (
        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <StaffCalendarView
            staffData={staffData}
            selectedDate={selectedDate}
            onSelectDate={handleDateChange}
            monthlyAvailability={monthlyAvailability}
            onMonthYearChange={handleMonthYearChange}
            loadingMonthlyData={loadingMonthlyData}
            onSelectTime={handleTimeSelect}
            loading={loadingDailyData}
          />
        </div>
      ) : (
        <div className="p-6 bg-yellow-100 rounded-lg text-center text-yellow-800 font-semibold shadow">
          No availability data found for this staff member.
        </div>
      )}
      {selectedAppointment && (
        <div
          ref={drawerRef}
          className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white shadow-2xl z-50 transition-transform duration-300 ease-in-out ${dialogVisible ? "translate-x-0" : "translate-x-full"}`}
          style={{ borderTopLeftRadius: 24, borderBottomLeftRadius: 24 }}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-blue-100 bg-gradient-to-r from-blue-50 to-white rounded-tl-2xl">
            <span className="text-2xl font-extrabold text-blue-900 flex items-center gap-2">
              Appointment Details
            </span>
            <button
              className="text-blue-500 hover:text-blue-700 text-2xl font-bold focus:outline-none"
              onClick={() => {
                setDialogVisible(false);
                setSelectedAppointment(null);
              }}
              aria-label="Close"
            >
              &times;
            </button>
          </div>
          <div className="p-6 overflow-y-auto h-[calc(100%-72px)] flex flex-col gap-6">
            <AppointmentDetail
              appointment={selectedAppointment}
              onStatusChange={handleStatusChange}
              reload={() => fetchStaffAvailability(staffId || 0, selectedDate)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
