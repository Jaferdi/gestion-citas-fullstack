"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "primereact/button";
import { Avatar } from "primereact/avatar";

export default function MenuBar() {
    const router = useRouter();

    return (
        <div className="bg-white text-black">
            <div className="menu-bar flex justify-between items-center p-4 border-b border-gray-600">
                <button
                    className="text-black hover:text-gray-300 flex items-center"
                    onClick={() => router.push("/dashboard")}
                >
                    <i className="pi pi-home mr-2"></i>
                    Dashboard
                </button>
                <img
                    src="company-logo.png"
                    alt="Company Logo"
                    className="h-10"
                />
                <Avatar image="logo.png" shape="circle" className="border border-gray-500" />
            </div>
        </div>
    );
}
