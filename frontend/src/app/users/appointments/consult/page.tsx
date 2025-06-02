import React from "react";
import MenuBar from "@/shared/components/MenuBar/MenuBar";
import Footer from "@/shared/components/Footer/Footer";
import RoleGuard from "@/shared/components/Auth/RoleGuard";
import AppointmentsConsultContainer from "@/appointments/container/users/AppointmentsConsultContainer";
import ShowAppointmentTour from "@/appointments/components/tours/ShowAppointmentsTour";
const DepartmentsPage = () => {
  return (
    <RoleGuard allowedRoles="ciudadano">
      <div className="flex flex-col min-h-screen">
        <div className="flex flex-col flex-1">
          <MenuBar />
          <main className="flex-1 p-8">
            <AppointmentsConsultContainer />
          </main>
          <ShowAppointmentTour />
        </div>
        <Footer />
      </div>
    </RoleGuard>
  );
};

export default DepartmentsPage;
