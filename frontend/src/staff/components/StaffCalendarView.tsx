import React from "react";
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
  monthlyAvailability: { date: string; hasAppointments: boolean }[];
  onMonthYearChange: (year: number, month: number) => void;
  loadingMonthlyData?: boolean;
  loading?: boolean;
}

const StaffCalendarView: React.FC<StaffCalendarViewProps> = ({
  staffData,
  selectedDate,
  onSelectDate,
  onSelectTime,
  monthlyAvailability,
  onMonthYearChange,
  loadingMonthlyData,
  loading,
}) => {
  const handleTimeSelect = (slot: any) => {
    if (onSelectTime) {
      onSelectTime(slot); 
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

        {loadingMonthlyData && (
          <p className="text-sm italic text-gray-500">
            Updating calendar data...
          </p>
        )}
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
                const dateStr = cellDate.toISOString().split("T")[0];

                const isSelected =
                  cellDate.getDate() === selectedDate.getDate() &&
                  cellDate.getMonth() === selectedDate.getMonth() &&
                  cellDate.getFullYear() === selectedDate.getFullYear();

                const isToday =
                  new Date().toDateString() === cellDate.toDateString();

                const dayAvailability = monthlyAvailability.find(
                  (day) => day.date === dateStr
                );
                const hasAppointments =
                  dayAvailability?.hasAppointments || false;

                if (isSelected) {
                  info.el.style.backgroundColor = "#fee2e2";
                } else if (hasAppointments) {
                  info.el.style.backgroundColor = "#fef9c3";
                } else if (isToday) {
                  info.el.style.backgroundColor = "#e0f2fe";
                }
              }}
              datesSet={(dateInfo) => {
                const visibleDate = dateInfo.view.currentStart;
                const newYear = visibleDate.getFullYear();
                const newMonth = visibleDate.getMonth() + 1;

                onMonthYearChange(newYear, newMonth);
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
