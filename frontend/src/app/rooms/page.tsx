import React from 'react';
import SidebarMenu from '@/shared/components/SideBar/SideBar';
import AuthGuard from '@/shared/components/Auth/AuthGuard';
import RoomContainer from '@/room/container/RoomContainer';
const RoomPage = () => {
    return (
        <AuthGuard>
        <div className="flex">
            <SidebarMenu />
            <main className="flex-1 p-8">
                <h1 className="text-3xl font-bold mb-6">Room</h1>
                <div className="bg-white shadow-md rounded-lg p-6">
                    <RoomContainer />
                </div>
            </main>
        </div>
    </AuthGuard>
    );
};

export default RoomPage;
