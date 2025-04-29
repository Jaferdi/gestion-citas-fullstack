import { useState, useEffect } from 'react';
import axiosInstance from '@/utils/axiosInstance';
import { Location } from '@/domain/entities/LocationEntity';

export const useGetLocation = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalLocation, setTotalLocation] = useState<number>(0);

  useEffect(() => {
    fetchLocation(1);
  }, []);

  const fetchLocation = async (page: number = 1, limit: number = 10): Promise<Location[]> => {
    try {
      setLoading(true);
      setError(null);
      const res = await axiosInstance.get('/v1/location', {
        params: { page, limit }
      });
      setLocations(res.data.data);
      setTotalLocation(res.data.total);
      
      return res.data.data;
    } catch (error: any) {
      const errorMessage = error.response?.data?.message ?? 
                          error.message ?? 
                          'Unknown error occurred';
      console.error("Error fetching locations:", errorMessage, error);
      setError(errorMessage);
      setLocations([]);
      setTotalLocation(0);
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchLocation,
    locations,
    loading,
    error,
    totalLocation
  };
};
