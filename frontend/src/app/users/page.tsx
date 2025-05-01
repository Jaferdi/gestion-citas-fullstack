import React from 'react';
import SidebarMenu from '@/shared/components/SideBar/SideBar';
import MenuBar from '@/shared/components/MenuBar/MenuBar';
import Footer from '@/shared/components/Footer/Footer';
import AuthGuard from '@/shared/components/Auth/AuthGuard';
import UsersContainer from '@/users/container/UsersContainer';

const UsersPage = () => {
  return (
    <AuthGuard>
      <div className="flex flex-col min-h-screen">
        <div className="flex flex-1">
          <SidebarMenu />
          <div className="flex flex-col flex-1">
            <MenuBar />
            <main className="flex-1 p-8">
              <h1 className="text-3xl font-bold mb-6">Users</h1>
              <div className="bg-white shadow-md rounded-lg p-6">
                <UsersContainer />
              </div>
            </main>
          </div>
        </div>
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default UsersPage;
