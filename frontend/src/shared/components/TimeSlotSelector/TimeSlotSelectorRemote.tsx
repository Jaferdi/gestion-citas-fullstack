import React from "react";

interface TimeSlotSelectorProps {
  selectedDate: Date | null;
  timeSlots: string[];
  onChange: (date: Date) => void;
  variant?: "primary" | "success";
}

const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({
  selectedDate,
  timeSlots,
  onChange,
  variant = "success",
}) => {
  const colorClasses = {
    primary: {
      selected: "bg-indigo-600 text-white ring-2 ring-offset-2 ring-indigo-600",
      default: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200",
      disabled: "bg-gray-200 text-gray-400 cursor-not-allowed",
    },
    success: {
      selected: "bg-green-700 text-white ring-2 ring-offset-2 ring-green-700",
      default: "bg-green-500 text-white hover:bg-green-600",
      disabled: "bg-gray-200 text-gray-400 cursor-not-allowed",
    },
  };

  const handleTimeSelect = (time: string) => {
    if (!selectedDate || isTimeSlotPassed(time)) return;

    const [hours, minutes] = time.split(":").map(Number);
    const newDate = new Date(selectedDate);
    newDate.setHours(hours, minutes, 0, 0);
    onChange(newDate);
  };

  const isTimeSelected = (time: string): boolean => {
    if (!selectedDate) return false;

    const [hours, minutes] = time.split(":").map(Number);
    return (
      selectedDate.getHours() === hours && selectedDate.getMinutes() === minutes
    );
  };

  const isTimeSlotPassed = (time: string): boolean => {
    if (!selectedDate) return false;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const selectedDay = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate()
    );

    if (today.getTime() === selectedDay.getTime()) {
      const [hours, minutes] = time.split(":").map(Number);
      const currentHours = now.getHours();
      const currentMinutes = now.getMinutes();
      if (
        currentHours > hours ||
        (currentHours === hours && currentMinutes >= minutes)
      ) {
        return true;
      }
    }

    return false;
  };

  const getTimeSlotClass = (time: string): string => {
    if (isTimeSelected(time)) {
      return colorClasses[variant].selected;
    } else if (isTimeSlotPassed(time)) {
      return colorClasses[variant].disabled;
    } else {
      return colorClasses[variant].default;
    }
  };

  return (
    <div className="mt-4">
      <h3 className="text-xl font-bold mb-2">Available Time Slots</h3>
      <p className="text-sm text-gray-700 mb-4">
        Select a time slot for your remote appointment
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-5 gap-2">
        {timeSlots.map((time) => (
          <button
            key={time}
            type="button"
            onClick={() => handleTimeSelect(time)}
            disabled={isTimeSlotPassed(time)}
            className={`
              w-full p-2 rounded-lg font-medium text-sm transition-all
              ${getTimeSlotClass(time)}
            `}
          >
            {time}
          </button>
        ))}
      </div>

      {selectedDate && isSameDay(new Date(), selectedDate) && (
        <p className="text-xs text-gray-500 mt-2 italic">
          <i className="pi pi-info-circle mr-1"></i>
          Time slots earlier than current time are disabled
        </p>
      )}
    </div>
  );
};

function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

export default TimeSlotSelector;
