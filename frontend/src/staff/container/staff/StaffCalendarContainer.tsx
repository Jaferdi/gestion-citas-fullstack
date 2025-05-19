"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useGetStaffAvailabilityByIdAndDate } from "@/appointments/hooks/useGetStaffAvailabilityByIdAndDate";
import StaffCalendarView from "@/staff/components/StaffCalendarView";
import { ProgressSpinner } from "primereact/progressspinner";
import { Message } from "primereact/message";
import { getUserDataFromToken } from "@/utils/getUserDataFromToken";

export default function StaffCalendarContainer() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const userData = getUserDataFromToken();
  const staffId = userData?.id;

  const { staffData, loading, error, fetchStaffAvailability } =
    useGetStaffAvailabilityByIdAndDate();

  const loadStaffAvailability = useCallback(() => {
    if (staffId) {
      fetchStaffAvailability(staffId, selectedDate);
    }
  }, [staffId, selectedDate]);

  useEffect(() => {
    loadStaffAvailability();
  }, [loadStaffAvailability]);

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
  };

  if (!staffId) {
    return (
      <div className="p-4 bg-yellow-50 rounded-lg text-center">
        No staff ID found. Please log in with a staff account.
      </div>
    );
  }

  return (
    <div className="staff-calendar-container">
      {error && (
        <Message severity="error" text={error} className="w-full mb-4" />
      )}

      {loading ? (
        <div className="flex justify-center items-center p-6">
          <ProgressSpinner />
          <span className="ml-2">Loading availability...</span>
        </div>
      ) : staffData ? (
        <StaffCalendarView
          staffData={staffData}
          selectedDate={selectedDate}
          onSelectDate={handleDateChange}
        />
      ) : (
        <div className="p-4 bg-yellow-50 rounded-lg text-center">
          No availability data found for this staff member
        </div>
      )}
    </div>
  );
}
