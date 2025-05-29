"use client";
import { useRouter } from "next/navigation";
import Card from "@/shared/components/Card/Card";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getUserDataFromToken } from "@/utils/getUserDataFromToken";
import { ProgressSpinner } from "primereact/progressspinner";
import { UserData } from "@/domain/entities/UserData";
import StaffDashboardTour from "../components/StaffDashboardTour";

const DashboardStaff = () => {
  const router = useRouter();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const loadUserData = async () => {
      try {
        setLoading(true);
        const data = getUserDataFromToken();
        if (!data) {
          throw new Error("No user data found in token");
        }
        setUserData(data);
      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        setError(errorMessage);
        // También muestra el error en la consola
        console.error("Error loading user data:", err);
      } finally {
        setLoading(false);
      }
    };
    loadUserData();
  }, []);

  const handleCardClick = (route: string) => {
    router.push(route);
  };
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <ProgressSpinner
          style={{ width: "50px", height: "50px" }}
          strokeWidth="4"
        />
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
          <div className="text-red-500 text-5xl mb-4">
            <i className="pi pi-exclamation-triangle"></i>
          </div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Something went wrong
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-3 sm:p-6 overflow-hidden">
      <motion.div
        className="w-full max-w-7xl z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Welcome Section */}
        <motion.div
          id="welcome-section"
          className="bg-white p-5 sm:p-6 rounded-xl shadow-lg mb-8 border border-gray-100"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="bg-indigo-100 rounded-full w-14 h-14 flex items-center justify-center">
                <i className="pi pi-user text-indigo-600 text-2xl"></i>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                  Welcome back, {userData?.name || "User"}!
                </h2>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-sm text-gray-500">Today&apos;s Date</p>
              <p className="text-lg font-medium text-gray-700">
                {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Title Section */}
        <motion.div
          id="staff-portal-title"
          className="mb-8 sm:mb-16 mt-6 sm:mt-12 text-center"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
        >
          <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-800 mb-3 tracking-tight relative">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-700">
              Staff Portal
            </span>
          </h1>
          <motion.p
            className="text-gray-600 text-lg sm:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Manage your procedures and check your appointments easily
          </motion.p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">  
            <motion.div
            id="appointments-card"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1, type: "spring", stiffness: 50 }}
            whileHover={{ scale: 1.03, rotate: -0.5 }}
          >
            <Card
              title="Check Appointments"
              subTitle="View, manage and track all your scheduled appointments."
              header={
                <div className="rounded-full bg-purple-100 w-16 h-16 flex items-center justify-center mb-2 transform group-hover:scale-110 transition-transform duration-300">
                  <i className="pi pi-calendar text-purple-600 text-4xl"></i>
                </div>
              }
              footer={
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg inline-flex items-center justify-center transform hover:translate-x-2 transition-transform duration-300 w-full">
                  Access{" "}
                  <i className="pi pi-arrow-right ml-2 transition-transform duration-300 group-hover:translate-x-1"></i>
                </div>
              }
              onClick={() => handleCardClick("/staff/appointments")}
              className="group h-72 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur cursor-pointer relative overflow-hidden"
              style={{
                backgroundImage:
                  "radial-gradient(circle at top right, rgba(147, 51, 234, 0.1), transparent 250px)",
              }}
            />
          </motion.div>

          <motion.div
            id="calendar-card"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 50 }}
            whileHover={{ scale: 1.03, rotate: 0.5 }}
          >
            <Card
              title="Staff Calendar"
              subTitle="Check your work schedule and manage your availability."
              header={
                <div className="rounded-full bg-green-100 w-16 h-16 flex items-center justify-center mb-2 transform group-hover:scale-110 transition-transform duration-300">
                  <i className="pi pi-calendar-times text-green-600 text-4xl"></i>
                </div>
              }
              footer={
                <div className="bg-gradient-to-r from-green-600 to-teal-500 text-white py-3 px-6 rounded-lg inline-flex items-center justify-center transform hover:translate-x-2 transition-transform duration-300 w-full">
                  View Schedule <i className="pi pi-arrow-right ml-2"></i>
                </div>
              }
              onClick={() => handleCardClick("/staff/calendar")}
              className="group h-72 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur cursor-pointer relative overflow-hidden"
              style={{
                backgroundImage:
                  "radial-gradient(circle at top right, rgba(16, 185, 129, 0.1), transparent 250px)",
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardStaff;
