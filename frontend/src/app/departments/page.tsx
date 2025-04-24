// app/departments/page.tsx
"use client";

import React from 'react';
import SidebarMenu from '@/shared/components/SideBar/SideBar';
import AuthGuard from '@/shared/components/Auth/AuthGuard';
const DepartmentsPage = () => {
    return (
        <AuthGuard>
        <div className="flex">
            <SidebarMenu />
            <main className="flex-1 p-8">
                <h1 className="text-3xl font-bold mb-6">Departments</h1>
                <div className="bg-white shadow-md rounded-lg p-6">
                    <p className="text-gray-600">List of departments will appear here.</p>
                </div>
            </main>
        </div>
    </AuthGuard>
    );
};

export default DepartmentsPage;
