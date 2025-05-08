"use client";
import React, { useState, useEffect } from "react";

export default function AppointmentsContainer() {



    // State to store user data
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Function to decode JWT token and extract user data
    const getUserDataFromToken = () => {
        try {
            setLoading(true);
            // Get token from localStorage
            const token = localStorage.getItem('token');
            
            if (!token) {
                throw new Error('No authentication token found');
            }

            // Decode JWT token (split by dot, take the payload part, and decode)
            const payload = token.split('.')[1];
            const decodedData = JSON.parse(atob(payload));
            setUserData(decodedData);
        } catch (err) {
            setError(err.message);
            console.error('Error extracting user data from token:', err);
        } finally {
            setLoading(false);
        }
    };

    // Extract user data from token on component mount
    useEffect(() => {
        getUserDataFromToken();
    }, []);



  


  return (
    <div>
      <div className="flex justify-between mb-4">
       
      </div>
    </div>
  );
}
