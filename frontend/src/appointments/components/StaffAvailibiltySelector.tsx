import React, { useCallback, useMemo } from "react";
import { Card } from "primereact/card";
import CustomButton from "@/shared/components/Button/Button";
import { StaffMember } from "@/domain/entities/StaffAvaibiltyMember";

interface CombinedAvailabilityGridProps {
  staffList: StaffMember[];
  selectedTime: string | null;
  onSelectTime: (time: string, staffId: number) => void;
  selectedDate?: Date;
}

const CombinedAvailabilityGrid: React.FC<CombinedAvailabilityGridProps> = ({
  staffList,
  selectedTime,
  onSelectTime,
  selectedDate,
}) => {
  const isToday = useMemo(() => {
    if (!selectedDate) return false;
    const today = new Date();
    return (
      selectedDate.getDate() === today.getDate() &&
      selectedDate.getMonth() === today.getMonth() &&
      selectedDate.getFullYear() === today.getFullYear()
    );
  }, [selectedDate]);

  const currentTime = useMemo(() => {
    const now = new Date();
    return {
      hours: now.getHours(),
      minutes: now.getMinutes(),
    };
  }, []);

  const isPastTime = useCallback(
    (timeString: string) => {
      if (!isToday) return false;

      const [hours, minutes] = timeString.split(":").map(Number);
      return (
        hours < currentTime.hours ||
        (hours === currentTime.hours && minutes < currentTime.minutes)
      );
    },
    [isToday, currentTime]
  );

  const combinedSlots = useMemo(() => {
    if (!staffList || staffList.length === 0) return [];
    const firstStaff = staffList[0];
    const allTimeSlots = firstStaff.availableSlots.map((slot) => slot.time);
    return allTimeSlots.map((time) => {
      const availableStaff = staffList.filter((staff) => {
        const slot = staff.availableSlots.find((s) => s.time === time);
        return slot && slot.available;
      });

      const isPast = isPastTime(time);

      return {
        time,
        available: availableStaff.length > 0 && !isPast,
        isPast,
        availableStaffIds: availableStaff.map((s) => s.id),
        availableStaffNames: availableStaff.map((s) => s.name),
      };
    });
  }, [staffList, isPastTime]);

  const handleSelectTime = (time: string, availableStaffIds: number[]) => {
    if (availableStaffIds.length > 0) {
      onSelectTime(time, availableStaffIds[0]);
    }
  };

  if (!staffList || staffList.length === 0) {
    return (
      <div className="p-4 bg-yellow-50 rounded-lg">No staff available</div>
    );
  }

  return (
    <Card className="combined-availability p-0 rounded-2xl">
      <div className="space-y-4 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
        <h3 className="text-xl font-bold mb-2">Available Time Slots</h3>
        <p className="text-sm text-gray-700">
          Select a green time slot to schedule your appointment
        </p>
        {isToday && (
          <p className="text-xs text-gray-500 italic">
            Times before the current time ({currentTime.hours}:
            {currentTime.minutes < 10
              ? "0" + currentTime.minutes
              : currentTime.minutes}
            ) are disabled
          </p>
        )}
      </div>

      <div className="p-4">
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-5 gap-2">
          {combinedSlots.map((slot) => {
            return (
              <div
                key={slot.time}
                className="relative"
                id={`time-${slot.time.replace(":", "-")}`}
              >
                <CustomButton
                  onClick={() =>
                    slot.available &&
                    handleSelectTime(slot.time, slot.availableStaffIds)
                  }
                  disabled={!slot.available || slot.isPast}
                  className={`
                    w-full p-3 rounded-lg font-medium transition-all
                    ${
                      slot.isPast
                        ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                        : !slot.available
                          ? "bg-red-500 text-white border-2 border-red-600 opacity-80 cursor-not-allowed hover:bg-red-600"
                          : selectedTime === slot.time
                            ? "bg-green-700 text-white ring-2 ring-offset-2 ring-green-700"
                            : "bg-green-500 text-white hover:bg-green-600"
                    }
                  `}
                >
                  {slot.time}
                </CustomButton>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

export default CombinedAvailabilityGrid;
