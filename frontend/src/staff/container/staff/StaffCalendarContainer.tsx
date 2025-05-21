"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useGetStaffAvailabilityByIdAndDate } from "@/appointments/hooks/useGetStaffAvailabilityByIdAndDate";
import { useGetAppointmentsStaffAvailabilityByMonth } from "@/appointments/hooks/useGetAppointmentsStaffAvaibilityByMonth";
import StaffCalendarView from "@/staff/components/StaffCalendarView";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { getUserDataFromToken } from "@/utils/getUserDataFromToken";

export default function StaffCalendarContainer() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [staffId, setStaffId] = useState<number | null>(null);
  const [visibleYear, setVisibleYear] = useState(selectedDate.getFullYear());
  const [visibleMonth, setVisibleMonth] = useState(selectedDate.getMonth() + 1);

  const lastLoadedPeriod = useRef({ year: 0, month: 0 });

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

  return (
    <div className="staff-calendar-container">
      {hasError && (
        <Message severity="error" text={errorMessage} className="w-full mb-4" />
      )}

      {loadingMonthlyData && loadingDailyData ? (
        <div className="flex justify-center items-center p-6">
          <ProgressSpinner />
          <span className="ml-2">Loading availability...</span>
        </div>
      ) : staffData ? (
        <StaffCalendarView
          staffData={staffData}
          selectedDate={selectedDate}
          onSelectDate={handleDateChange}
          monthlyAvailability={monthlyAvailability}
          onMonthYearChange={handleMonthYearChange}
          loadingMonthlyData={loadingMonthlyData}
        />
      ) : (
        <div className="p-4 bg-yellow-50 rounded-lg text-center">
          No availability data found for this staff member
        </div>
      )}
    </div>
  );
}
