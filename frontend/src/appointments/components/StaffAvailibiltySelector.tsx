import React, { useMemo } from "react";
import { Card } from "primereact/card";
import CustomButton from "@/shared/components/Button/Button";

interface TimeSlot {
  time: string;
  available: boolean;
}

interface StaffMember {
  id: number;
  name: string;
  position?: string;
  availableSlots: TimeSlot[];
}

interface CombinedAvailabilityGridProps {
  staffList: StaffMember[];
  selectedTime: string | null;
  onSelectTime: (time: string, staffId: number) => void;
}

const CombinedAvailabilityGrid: React.FC<CombinedAvailabilityGridProps> = ({
  staffList,
  selectedTime,
  onSelectTime,
}) => {
  const combinedSlots = useMemo(() => {
    if (!staffList || staffList.length === 0) return [];
    const firstStaff = staffList[0];
    const allTimeSlots = firstStaff.availableSlots.map((slot) => slot.time);

    return allTimeSlots.map((time) => {
      const availableStaff = staffList.filter((staff) => {
        const slot = staff.availableSlots.find((s) => s.time === time);
        return slot && slot.available;
      });

      return {
        time,
        available: availableStaff.length > 0,
        availableStaffIds: availableStaff.map((s) => s.id),
        availableStaffNames: availableStaff.map((s) => s.name),
      };
    });
  }, [staffList]);

  const handleSelectTime = (time: string, availableStaffIds: number[]) => {
    if (availableStaffIds.length > 0) {
      onSelectTime(time, availableStaffIds[0]);
    }
  };

  if (!staffList || staffList.length === 0) {
    return (
      <div className="p-4 bg-yellow-50 rounded-lg">
        No hay personal disponible
      </div>
    );
  }

  return (
    <Card className="combined-availability p-0 rounded-2xl">
      <div className="space-y-4 bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
        <h3 className="text-xl font-bold mb-2">Available Time Slots</h3>
        <p className="text-sm text-gray-700">
          Select a green time slot to schedule your appointment
        </p>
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
                  disabled={!slot.available}
                  className={`
                    w-full p-3 rounded-lg font-medium transition-all
                    ${
                      !slot.available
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
