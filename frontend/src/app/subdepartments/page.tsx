import React from 'react';
import SidebarMenu from '@/shared/components/SideBar/SideBar';
import AuthGuard from '@/shared/components/Auth/AuthGuard';
import SubDepartmentsContainer from '@/subdepartments/container/SubDepartmentsContainer';
const SubDepartmentsPage = () => {
    return (
        <AuthGuard>
        <div className="flex">
            <SidebarMenu />
            <main className="flex-1 p-8">
                <h1 className="text-3xl font-bold mb-6">SubDepartments</h1>
                <div className="bg-white shadow-md rounded-lg p-6">
                    <SubDepartmentsContainer />
                </div>
            </main>
        </div>
    </AuthGuard>
    );
};

export default SubDepartmentsPage;
