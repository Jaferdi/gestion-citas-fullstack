"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation'; 
import Card from '@/shared/components/Card/Card';
import { PrimeIcons } from 'primereact/api';

const DashboardUsers = () => {
    const router = useRouter();
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true); 
    }, []);

    const handleCardClick = (route: string) => {
        router.push(route);
    };

    return (
        <div className="flex flex-col items-center justify-start min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
            <div className="w-full max-w-7xl">
                <div className="mb-16 mt-12 text-center">
                    <h1 className="text-5xl font-extrabold text-gray-800 mb-3 tracking-tight">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-700">
                            User Portal
                        </span>
                    </h1>
                    <p className="text-gray-600 text-xl max-w-2xl mx-auto">
                        Manage your procedures and check your appointments easily
                    </p>
                </div>
                
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <Card
                        title="Request Procedure"
                        subTitle="Start and manage your administrative procedures online easily and securely."
                        header={
                            <div className="rounded-full bg-blue-100 w-16 h-16 flex items-center justify-center mb-2 transform group-hover:scale-110 transition-transform duration-300">
                                <i className={`${PrimeIcons.FILE} text-blue-600 text-3xl`}></i>
                            </div>
                        }
                        footer={
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 px-6 rounded-lg inline-flex items-center justify-center transform hover:translate-x-2 transition-transform duration-300 w-full">
                                Access <i className={`${PrimeIcons.ARROW_RIGHT} ml-2`}></i>
                            </div>
                        }
                        onClick={() => handleCardClick('/users/procedures')}
                        className="group h-72 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur cursor-pointer relative overflow-hidden"
                        style={{
                            backgroundImage: 'radial-gradient(circle at top right, rgba(59, 130, 246, 0.1), transparent 250px)'
                        }}
                    />
                    
                    <Card
                        title="Check Appointments"
                        subTitle="View, manage and track all your scheduled appointments."
                        header={
                            <div className="rounded-full bg-purple-100 w-16 h-16 flex items-center justify-center mb-2 transform group-hover:scale-110 transition-transform duration-300">
                                <i className={`${PrimeIcons.CALENDAR} text-purple-600 text-3xl`}></i>
                            </div>
                        }
                        footer={
                            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 px-6 rounded-lg inline-flex items-center justify-center transform hover:translate-x-2 transition-transform duration-300 w-full">
                                Access <i className={`${PrimeIcons.ARROW_RIGHT} ml-2`}></i>
                            </div>
                        }
                        onClick={() => handleCardClick('/user/appointments')}
                        className="group h-72 shadow-xl hover:shadow-2xl hover:-translate-y-2 hover:scale-105 transition-all duration-500 ease-in-out rounded-xl border border-gray-100 bg-white/90 backdrop-blur cursor-pointer relative overflow-hidden"
                        style={{
                            backgroundImage: 'radial-gradient(circle at top right, rgba(147, 51, 234, 0.1), transparent 250px)'
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
export default DashboardUsers;