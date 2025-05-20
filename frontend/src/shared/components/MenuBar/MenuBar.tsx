"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar } from "primereact/avatar";
import CustomButton from "../Button/Button";
import { useAuthStore } from "@/store/useAuth";
import NotificationBell from "@/shared/components/Notifications/NotificationBell";

export default function MenuBar() {
  const router = useRouter();
  const { getUserRole, logout } = useAuthStore();
  const [userRole, setUserRole] = useState<string>("");

  useEffect(() => {
    const role = getUserRole();
    setUserRole(role ?? "user");
  }, [getUserRole]);

  const handleHomeClick = () => {
    switch (userRole) {
      case "admin":
        router.push("/dashboard/admin");
        break;
      case "staff":
        router.push("/dashboard/staff");
        break;
      case "user":
      default:
        router.push("/dashboard/users");
        break;
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="bg-white shadow-md p-4">
      <div className="flex justify-between items-center">
        <div className="mr-6">
          <CustomButton
            className="text-black hover:text-gray-300 flex items-center text-lg px-4"
            onClick={handleHomeClick}
          >
            <i className="pi pi-home mr-2"></i>
            Home
          </CustomButton>
        </div>
        <div className="flex-grow flex justify-center items-center">
          <img
            src="/company.png"
            alt="Company Logo"
            className="h-30 w-full max-w-[200px] object-cover"
          />
        </div>

        <div className="flex items-center gap-3 ml-4">
          {(userRole === "ciudadano" || userRole === "staff") && (
            <>
              <NotificationBell />
              <CustomButton
                className="text-white flex items-center gap-2 rounded-lg px-4 py-2 bg-gradient-to-br from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition-all duration-300 ease-in-out shadow-md hover:shadow-blue-200/40"
                onClick={handleLogout}
              >
                <i className="pi pi-sign-out"></i>
                Logout
              </CustomButton>
            </>
          )}
          <Avatar
            image="/logo.png"
            shape="circle"
            className="border border-gray-500 h-12 w-12"
          />
        </div>
      </div>
    </div>
  );
}
