import React from "react";
import SidebarMenu from "@/shared/components/SideBar/SideBar";
import MenuBar from "@/shared/components/MenuBar/MenuBar";
import Footer from "@/shared/components/Footer/Footer";
import RoleGuard from "@/shared/components/Auth/RoleGuard";
import DashboardAdmin from "@/dashboard/dashboardAdmin/container/dashboardAdmin";
const DashBoardPage = () => {
  return (
    <RoleGuard allowedRoles="admin">
      <div className="flex flex-col min-h-screen">
        <div className="flex flex-1">
          <SidebarMenu />
          <div className="flex flex-col flex-1">
            <MenuBar />
            <main className="flex-1 p-8">
              <div className="bg-white shadow-md rounded-lg p-6">
                <DashboardAdmin />
              </div>
            </main>
          </div>
        </div>
        <Footer />
      </div>
    </RoleGuard>
  );
};

export default DashBoardPage;
