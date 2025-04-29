import React from 'react';
import SidebarMenu from '@/shared/components/SideBar/SideBar';
import AuthGuard from '@/shared/components/Auth/AuthGuard';
import OfficesContainer from '@/offices/container/OfficesContainer';
const LocationPage = () => {
    return (
        <AuthGuard>
        <div className="flex">
            <SidebarMenu />
            <main className="flex-1 p-8">
                <h1 className="text-3xl font-bold mb-6">Offices</h1>
                <div className="bg-white shadow-md rounded-lg p-6">
                    <OfficesContainer />
                </div>
            </main>
        </div>
    </AuthGuard>
    );
};

export default LocationPage;
