import { useState } from 'react';
import axiosInstance from '@/utils/axiosInstance';

export const useAvailableTimeSlots = () => {
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

 const fetchAvailableTimeSlots = async (date: Date, staffId?: number) => {
  try {
    setLoading(true);
    setError(null);

    const formattedDate = date.toISOString().split('T')[0]; 
    
    // Log the request parameters
    console.log("Fetching available slots with:", { date: formattedDate, staffId });
    
    const params: Record<string, string> = { date: formattedDate };
    if (staffId) params.staffId = staffId.toString();
    
    // Log the request URL and params
    console.log("API Request:", '/v1/appointments/available-slots', params);
    
    const response = await axiosInstance.get('/v1/appointments/available-slots', { params });
    
    // Log the response
    console.log("API Response:", response.data);
    
    setAvailableSlots(response.data);
    return response.data;
  } catch (error: any) {
    // Log detailed error information
    console.error("Error fetching available slots:", error);
    console.error("Response data:", error.response?.data);
    console.error("Status:", error.response?.status);
    
    const errorMessage = error.response?.data?.message || 'Failed to fetch available time slots';
    setError(errorMessage);
    return [];
  } finally {
    setLoading(false);
  }
};

  return {
    availableSlots,
    loading,
    error,
    fetchAvailableTimeSlots
  };
};