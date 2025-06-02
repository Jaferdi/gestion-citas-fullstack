import React from "react";
import MenuBar from "@/shared/components/MenuBar/MenuBar";
import DashboardStaff from "@/dashboard/dashboardStaff/container/DashBoardStaff";
import Footer from "@/shared/components/Footer/Footer";
import RoleGuard from "@/shared/components/Auth/RoleGuard";
import StaffDashboardTour from "@/dashboard/dashboardStaff/components/StaffDashboardTour";
const DashboardStaffPPage = () => {
  return (
    <RoleGuard allowedRoles="staff">
      <div className="flex flex-col min-h-screen">
        <div className="flex flex-col flex-1">
          <MenuBar />
          <main className="flex-1 p-8">
            <div className="bg-white shadow-md rounded-lg p-6">
              <DashboardStaff />
              <StaffDashboardTour />
            </div>
          </main>
        </div>
        <Footer />
      </div>
    </RoleGuard>
  );
};

export default DashboardStaffPPage;
