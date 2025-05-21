import React, { useState, useEffect } from "react";
import { Card } from "primereact/card";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import timeGridPlugin from "@fullcalendar/timegrid";
import CustomButton from "@/shared/components/Button/Button";
import { StaffMember } from "@/domain/entities/StaffAvaibiltyMember";

interface StaffCalendarViewProps {
  staffData: StaffMember;
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  onSelectTime?: (time: string) => void;
}

const StaffCalendarView: React.FC<StaffCalendarViewProps> = ({
  staffData,
  selectedDate,
  onSelectDate,
  onSelectTime,
}) => {
  const handleTimeSelect = (time: string) => {
    if (onSelectTime) {
      onSelectTime(time);
    }
  };

  const sortedSlots = [...staffData.availableSlots].sort((a, b) => {
    return a.time.localeCompare(b.time);
  });

  const handleDateClick = (info: any) => {
    const clickedDate = new Date(info.date);
    onSelectDate(clickedDate);
  };
  return (
    <Card className="p-0 rounded-2xl shadow-md">
      <div className="space-y-4 bg-indigo-50 p-6 rounded-t-2xl border border-indigo-100">
        <h3 className="text-xl font-bold mb-2">
          Schedule for {staffData.name}
        </h3>
        <p className="text-sm text-gray-700">
          Select a date to view available time slots
        </p>
      </div>

      <div className="p-4 space-y-4">
        <div className="mb-4">
          <label className="block mb-2 font-medium">Select Date</label>
          <div className="calendar-wrapper w-full">
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialDate={selectedDate}
              editable={false}
              selectable={true}
              dateClick={handleDateClick}
              fixedWeekCount={false}
              contentHeight="auto"
              dayMaxEventRows={true}
              dayCellDidMount={(info) => {
                const isToday =
                  new Date(info.date).toDateString() ===
                  new Date().toDateString();
                if (isToday) {
                  info.el.style.backgroundColor = "#e0f2fe";
                }
              }}
            />
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-red-600">
              Available slots on {selectedDate.toLocaleDateString()}
            </h4>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-5 gap-2">
            {sortedSlots.map((slot) => (
              <div key={slot.time} className="relative">
                <CustomButton
                  onClick={() => slot.available && handleTimeSelect(slot.time)}
                  disabled={!slot.available}
                  className={`
                    w-full p-3 rounded-lg font-medium transition-all
                    ${
                      !slot.available
                        ? "bg-red-500 text-white border-2 border-red-600 opacity-80 cursor-not-allowed hover:bg-red-600"
                        : "bg-green-500 text-white hover:bg-green-600"
                    }
                  `}
                >
                  {slot.time}
                </CustomButton>
              </div>
            ))}
          </div>

          {sortedSlots.length === 0 && (
            <div className="p-4 bg-yellow-50 rounded-lg text-center">
              No time slots available for this date
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default StaffCalendarView;
