import React from 'react';

interface TimeSlotSelectorProps {
  selectedDate: Date | null;
  timeSlots: string[];
  onChange: (date: Date) => void;
  variant?: 'primary' | 'success';
}

const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({
  selectedDate,
  timeSlots,
  onChange,
  variant = 'success'
}) => {
  const colorClasses = {
    primary: {
      selected: "bg-indigo-600 text-white ring-2 ring-offset-2 ring-indigo-600",
      default: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200",
    },
    success: {
      selected: "bg-green-700 text-white ring-2 ring-offset-2 ring-green-700",
      default: "bg-green-500 text-white hover:bg-green-600",
    }
  };

  const handleTimeSelect = (time: string) => {
    if (!selectedDate) return;
    
    const [hours, minutes] = time.split(":").map(Number);
    const newDate = new Date(selectedDate);
    newDate.setHours(hours, minutes, 0, 0);
    onChange(newDate);
  };

  const isTimeSelected = (time: string): boolean => {
    if (!selectedDate) return false;
    
    const [hours, minutes] = time.split(":").map(Number);
    return selectedDate.getHours() === hours && 
           selectedDate.getMinutes() === minutes;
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
            className={`
              w-full p-2 rounded-lg font-medium text-sm transition-all
              ${isTimeSelected(time) 
                ? colorClasses[variant].selected
                : colorClasses[variant].default
              }
            `}
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeSlotSelector;