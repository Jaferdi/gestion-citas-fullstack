"use client";
import React from "react";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { useRouter } from "next/navigation";
import RoleGuard from "@/shared/components/Auth/RoleGuard";
import MenuBar from "@/shared/components/MenuBar/MenuBar";
import Footer from "@/shared/components/Footer/Footer";

const StaffDashboardGuide = () => {
  const router = useRouter();

  return (
    <RoleGuard allowedRoles="staff">
      <div className="flex flex-col min-h-screen">
        <MenuBar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <Card title="Guía del Dashboard de Staff" className="mb-8">
              <div className="text-lg mb-4">
                Bienvenido a la guía del dashboard de personal. Aquí encontrarás información sobre las principales características de tu panel de control.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm">
                  <h3 className="text-xl font-bold text-purple-700 mb-3 flex items-center">
                    <i className="pi pi-user mr-2"></i>
                    Sección de Bienvenida
                  </h3>
                  <p className="text-gray-700">
                    En la parte superior del dashboard, encontrarás un mensaje de bienvenida personalizado con tu nombre y la fecha actual, lo que te permite confirmar rápidamente que has iniciado sesión correctamente.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm">
                  <h3 className="text-xl font-bold text-indigo-700 mb-3 flex items-center">
                    <i className="pi pi-calendar mr-2"></i>
                    Gestión de Citas
                  </h3>
                  <p className="text-gray-700">
                    La tarjeta "Check Appointments" te permite acceder rápidamente a todas tus citas programadas. Desde allí, podrás ver, gestionar y hacer seguimiento de todas las citas con facilidad.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm">
                  <h3 className="text-xl font-bold text-green-700 mb-3 flex items-center">
                    <i className="pi pi-calendar-times mr-2"></i>
                    Calendario de Staff
                  </h3>
                  <p className="text-gray-700">
                    La tarjeta "Staff Calendar" te permite acceder a tu horario de trabajo y gestionar tu disponibilidad. Esta herramienta es esencial para organizar tu jornada laboral de manera eficiente.
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm">
                  <h3 className="text-xl font-bold text-blue-700 mb-3 flex items-center">
                    <i className="pi pi-bars mr-2"></i>
                    Menú de Navegación
                  </h3>
                  <p className="text-gray-700">
                    El menú en la parte superior te permite navegar fácilmente entre las diferentes secciones de la plataforma, incluyendo la página de inicio y tus notificaciones.
                  </p>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="mb-4 text-gray-600 italic">
                  Para iniciar un tour interactivo que te guíe por estas características, haz clic en el botón de ayuda (ícono de interrogación) en la esquina inferior derecha del dashboard.
                </p>
                <Button 
                  label="Volver al Dashboard" 
                  icon="pi pi-arrow-left" 
                  className="p-button-primary" 
                  onClick={() => router.push('/dashboard/staff')}
                />
              </div>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    </RoleGuard>
  );
};

export default StaffDashboardGuide;
