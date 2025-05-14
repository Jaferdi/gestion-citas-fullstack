"use client";
import { useRouter } from "next/navigation";
import Card from "@/shared/components/Card/Card";
import { motion } from "framer-motion";

const DashboardUsers = () => {
  const router = useRouter();

  const handleCardClick = (route: string) => {
    router.push(route);
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 overflow-hidden">
      <motion.div
        className="w-full max-w-7xl z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="mb-16 mt-12 text-center"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
        >
          <h1 className="text-6xl font-extrabold text-gray-800 mb-3 tracking-tight relative">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-700">
              User Portal
            </span>
            <motion.span
              className="absolute -top-1 -right-1 w-2 h-2 bg-blue-600 rounded-full"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 1] }}
              transition={{ delay: 1.5, duration: 1 }}
            ></motion.span>
          </h1>
          <motion.p
            className="text-gray-600 text-xl max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Manage your procedures and check your appointments easily
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1, type: "spring", stiffness: 50 }}
            whileHover={{ scale: 1.03, rotate: 0.5 }}
          >
            <Card
              title="Request Procedure"
              subTitle="Start and manage your administrative procedures online easily and securely."
              header={
                <div className="rounded-full bg-blue-100 w-16 h-16 flex items-center justify-center mb-2 transform group-hover:scale-110 transition-transform duration-300">
                 <i className="pi pi-file text-blue-600 text-4xl"></i>
                </div>
              }
              footer={
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 px-6 rounded-lg inline-flex items-center justify-center transform hover:translate-x-2 transition-transform duration-300 w-full">
                  Access <i className="pi pi-arrow-right ml-2"></i>
                </div>
              }
              onClick={() => handleCardClick("/users/appointments/create")}
              className="group h-72 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur cursor-pointer relative overflow-hidden"
              style={{
                backgroundImage:
                  "radial-gradient(circle at top right, rgba(59, 130, 246, 0.1), transparent 250px)",
              }}
            />
          </motion.div>

          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 50 }}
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
              onClick={() => handleCardClick("/users/appointments/consult")}
              className="group h-72 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur cursor-pointer relative overflow-hidden"
              style={{
                backgroundImage:
                  "radial-gradient(circle at top right, rgba(147, 51, 234, 0.1), transparent 250px)",
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardUsers;
