import React from 'react';
import { StaffWithAvailability } from '../hooks/useAvailableStaffTimeSlots';
import { Card } from 'primereact/card';
import { Avatar } from 'primereact/avatar';
import { ProgressSpinner } from 'primereact/progressspinner';
import { Message } from 'primereact/message';

interface StaffAvailabilitySelectorProps {
  staffList: StaffWithAvailability[];
  loading: boolean;
  error: string | null;
  selectedStaff: number | null;
  selectedTime: string | null;
  onSelectStaffAndTime: (staffId: number, time: string) => void;
}

const StaffAvailabilitySelector: React.FC<StaffAvailabilitySelectorProps> = ({
  staffList,
  loading,
  error,
  selectedStaff,
  selectedTime,
  onSelectStaffAndTime
}) => {
  if (loading) {
    return <ProgressSpinner style={{ width: '50px', height: '50px' }} />;
  }

  if (error) {
    return <Message severity="error" text={error} />;
  }

  if (!staffList || staffList.length === 0) {
    return <Message severity="info" text="No hay personal disponible para esta sala" />;
  }

  return (
    <div className="staff-availability">
      <h3 className="text-xl font-bold my-3">Personal disponible</h3>
      
      <div className="grid">
        {staffList.map(staff => (
          <div key={staff.id} className="col-12 md:col-6 lg:col-4 p-2">
            <Card className="h-full">
              <div className="flex align-items-center mb-3">
                <Avatar 
                  image={staff.photo} 
                  shape="circle" 
                  className="mr-2"
                  icon={!staff.photo ? "pi pi-user" : undefined}
                />
                <div>
                  <h4 className="m-0">{staff.name}</h4>
                  {staff.position && <p className="text-sm text-gray-600 m-0">{staff.position}</p>}
                </div>
              </div>
              
              <h5 className="mt-3 mb-2">Horarios disponibles:</h5>
              <div className="grid">
                {staff.availableSlots.map(slot => (
                  <div key={slot.time} className="col-3 p-1">
                    <button
                      className={`p-button p-button-sm w-full ${
                        !slot.available 
                          ? 'p-disabled' 
                          : selectedStaff === staff.id && selectedTime === slot.time
                            ? 'p-button-primary' 
                            : 'p-button-outlined'
                      }`}
                      disabled={!slot.available}
                      onClick={() => onSelectStaffAndTime(staff.id, slot.time)}
                    >
                      {slot.time}
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffAvailabilitySelector;