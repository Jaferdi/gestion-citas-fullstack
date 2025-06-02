import React from "react";
import MenuBar from "@/shared/components/MenuBar/MenuBar";
import Footer from "@/shared/components/Footer/Footer";
import RoleGuard from "@/shared/components/Auth/RoleGuard";
import StaffRecordContainer from "@/staff/container/staff/StaffRecordContainer";
import StaffRecordTour from "@/staff/components/staff/tours/StaffRecordTour";
const StaffAppointmentsPage = () => {
  return (
    <RoleGuard allowedRoles="staff">
      <div className="flex flex-col min-h-screen">
        <div className="flex flex-col flex-1">
          <MenuBar />
          <main className="flex-1 p-8">
            <div className="bg-white shadow-md rounded-lg p-6">
              <StaffRecordContainer />
              <StaffRecordTour />
            </div>
          </main>
        </div>
        <Footer />
      </div>
    </RoleGuard>
  );
};

export default StaffAppointmentsPage;
