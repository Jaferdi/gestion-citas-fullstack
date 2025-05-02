"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation'; // Use `next/navigation` for client components
import Card from '../../shared/components/Card/Card';

const DashboardStaff = () => {
    const router = useRouter();
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true); // Trigger animation after component mounts
    }, []);

    const handleCardClick = (route: string) => {
        router.push(route);
    };

    return (
        <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-6">
            <h1 className="text-4xl font-extrabold text-gray-800 mb-12 mt-10 tracking-tight">
                Dashboard <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600">Admin</span>
            </h1>
            
            <div className={`grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-7xl transition-all duration-700 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                <Card
                    title="Department Management"
                    subTitle="Create, edit and manage departments and their relationships."
                    onClick={() => handleCardClick('/departments')}
                    className="h-56 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-transform duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur"
                />
                <Card
                    title="Staff Management"
                    subTitle="Create, edit and manage staff and get a quick overview."
                    onClick={() => handleCardClick('/staff')}
                    className="h-56 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-transform duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur"
                />
                <Card
                    title="Subdepartment Management"
                    subTitle="Create, edit and manage subdepartments and their relationships."
                    onClick={() => handleCardClick('/subdepartments')}
                    className="h-56 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-transform duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur"
                />
                <Card
                    title="Appointments"
                    subTitle="Manage staff appointments and schedules."
                    onClick={() => handleCardClick('/appointments')}
                    className="h-56 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-transform duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur"
                />
                <Card
                    title="Procedures"
                    subTitle="Manage and track procedures."
                    onClick={() => handleCardClick('/procedures')}
                    className="h-56 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-transform duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur"
                />
                <Card
                    title="User Management"
                    subTitle="Manage user management."
                    onClick={() => handleCardClick('/users')}
                    className="h-56 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-transform duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur"
                />
                <Card
                    title="Locations Management"
                    subTitle="Manage locations"
                    onClick={() => handleCardClick('/locations')}
                    className="h-56 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-transform duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur"
                />
                <Card
                    title="Office Management"
                    subTitle="Manage office locations."
                    onClick={() => handleCardClick('/offices')}
                    className="h-56 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-transform duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur"
                />
                <Card
                    title="Rooms Management"
                    subTitle="Manage room locations."
                    onClick={() => handleCardClick('/rooms')}
                    className="h-56 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-transform duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur"
                />
            </div>
        </div>
    );
};

export default DashboardStaff;
