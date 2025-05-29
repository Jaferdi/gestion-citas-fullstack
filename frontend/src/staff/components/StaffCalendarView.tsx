import React from "react";
import { Card } from "primereact/card";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import timeGridPlugin from "@fullcalendar/timegrid";
import CustomButton from "@/shared/components/Button/Button";
import { StaffMember } from "@/domain/entities/StaffAvaibiltyMember";
import { TimeSlot } from "@/domain/entities/TimeSlot";
import { CalendarDateClickInfo } from "@/domain/interfaces/CalendarInterfaces";


interface StaffCalendarViewProps {
  staffData: StaffMember;
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  onSelectTime?: (time: string) => void;
  monthlyAvailability: { date: string; hasAppointments: boolean }[];
  handleRouter: (route: string) => void;
}

const StaffCalendarView: React.FC<StaffCalendarViewProps> = ({
  staffData,
  selectedDate,
  onSelectDate,
  onSelectTime,
  monthlyAvailability,  handleRouter
}) => {
  const handleTimeSelect = (slot: TimeSlot) => {
    if (onSelectTime) {
      onSelectTime(slot.time);
    }
  };

  const sortedSlots = [...staffData.availableSlots].sort((a, b) => {
    return a.time.localeCompare(b.time);  });

  const handleDateClick = (info: CalendarDateClickInfo) => {
    const clickedDate = new Date(info.date);
    onSelectDate(clickedDate);
  };
  return (
    <Card className="p-0 rounded-2xl shadow-md">
      <div className="flex flex-col bg-indigo-50 p-6 rounded-t-2xl border border-indigo-100">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-bold">
        Schedule for {staffData.name}
          </h3>
          <CustomButton
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md text-sm"
            onClick={() => handleRouter("/staff/calendar/record")}
          >
            <i className="pi pi-history mr-1"></i>
            View Appointment History
          </CustomButton>
        </div>
        <p className="text-sm text-gray-700">
          Select a date to view available time slots
        </p>
      </div>

      <div className="p-4 space-y-4">
        <div className="mb-4">
          <label className="block mb-2 font-medium">Select Date</label>
          <div className="calendar-wrapper w-full">
            <FullCalendar
              key={selectedDate.toISOString()}
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialDate={selectedDate}
              editable={false}
              selectable={true}
              dateClick={handleDateClick}
              fixedWeekCount={false}
              contentHeight="auto"
              dayMaxEventRows={true}
              dayCellDidMount={(info) => {
                const cellDate = info.date;
                const dateStr = cellDate.toLocaleDateString("sv-SE");
                
                const today = new Date();
                const isToday =
                  cellDate.getDate() === today.getDate() &&
                  cellDate.getMonth() === today.getMonth() &&
                  cellDate.getFullYear() === today.getFullYear();

                const isSelected =
                  selectedDate &&
                  cellDate.getDate() === selectedDate.getDate() &&
                  cellDate.getMonth() === selectedDate.getMonth() &&
                  cellDate.getFullYear() === selectedDate.getFullYear();

                const dayAvailability = monthlyAvailability?.find(
                  (day) => day.date === dateStr
                );

                const hasAppointments =
                  dayAvailability?.hasAppointments === true;

                if (isSelected) {
                  info.el.style.backgroundColor = "#fee2e2";
                } else if (hasAppointments) {
                  info.el.style.backgroundColor = "#fef9c3";
                } else if (isToday) {
                  info.el.style.backgroundColor = "#dbeafe";
                } else {
                  info.el.style.backgroundColor = "";
                }
              }}
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-100 border-2 border-red-500 rounded-sm mr-2"></div>
              <span className="text-xs text-gray-600">Selected Date</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-100 rounded-sm mr-2"></div>
              <span className="text-xs text-gray-600">Today</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-yellow-100 border border-yellow-400 rounded-sm mr-2"></div>
              <span className="text-xs text-gray-600">Has Appointments</span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-red-600">
              Available slots on {selectedDate.toLocaleDateString()}
            </h4>
            <p className="text-sm text-blue-700 flex items-center gap-2 ">
              <i className="pi pi-info-circle text-blue-400 text-base"></i>
              Tap a time slot to see appointment details
            </p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-5 gap-2">
            {sortedSlots.map((slot) => (
              <div key={slot.time} className="relative">
                <CustomButton
                  onClick={() => handleTimeSelect(slot)}
                  className={`
                    w-full p-3 rounded-lg font-medium transition-all
                    ${
                      !slot.available
                        ? "bg-red-500 text-white border-2 border-red-600 opacity-80 hover:bg-red-600"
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
