import React from 'react';
import SidebarMenu from '@/shared/components/SideBar/SideBar';
import AuthGuard from '@/shared/components/Auth/AuthGuard';
import DepartmentsContainer from '@/deparments/container/DepartmentsContainer';
import Footer from '@/shared/components/Footer/Footer';
const DepartmentsPage = () => {
    return (
        <AuthGuard>
        <div className="flex flex-col min-h-screen">
          <div className="flex flex-1">
            <SidebarMenu />
            <main className="flex-1 p-8">
              <h1 className="text-3xl font-bold mb-6">Departments</h1>
              <div className="bg-white shadow-md rounded-lg p-6">
                <DepartmentsContainer />
              </div>
            </main>
          </div>
          <Footer />
        </div>
      </AuthGuard>
    );
};

export default DepartmentsPage;
