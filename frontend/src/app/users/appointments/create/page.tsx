
import React from 'react';
import MenuBar from '@/shared/components/MenuBar/MenuBar';
import Footer from '@/shared/components/Footer/Footer';
import RoleGuard from '@/shared/components/Auth/RoleGuard';
import AppointmentsCreateContainer from '@/appointments/container/users/AppointmentCreateContainer';
import SteppedAppointmentTour from '@/appointments/components/tours/SteppedAppointmentTour';
const DepartmentsPage = () => {
  return (
   <RoleGuard allowedRoles="ciudadano">
      <div className="flex flex-col min-h-screen">
          <div className="flex flex-col flex-1">
            <MenuBar />
            <main className="flex-1 p-8">
              <div className="bg-white shadow-md rounded-lg p-6">
                <AppointmentsCreateContainer />
              </div>
              <SteppedAppointmentTour />
            </main>
          </div>
        <Footer />
      </div>
    </RoleGuard>
  );
};

export default DepartmentsPage;
