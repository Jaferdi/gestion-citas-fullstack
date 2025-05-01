"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { Avatar } from "primereact/avatar";
import CustomButton from "../Button/Button";

export default function MenuBar() {
    const router = useRouter();

    return (
        <div className="bg-white text-black w-full h-[10vh]">
            <div className="flex justify-between items-center p-4 border-b border-gray-600 h-full w-full">
                <div>
                    <CustomButton
                        className="text-black hover:text-gray-300 flex items-center text-lg"
                        onClick={() => router.push("/dashboard")}
                    >
                        <i className="pi pi-home mr-2"></i>
                        Dashboard
                    </CustomButton>
                </div>
                <div className="flex-grow flex justify-center">
                    <img
                        src="company.png"
                        alt="Company Logo"
                        className="h-30 w-full max-w-[200px] object-cover"
                    />
                </div>
                <div>
                    <Avatar image="logo.png" shape="circle" className="border border-gray-500 h-12 w-12" />
                </div>
            </div>
        </div>
    );
}
