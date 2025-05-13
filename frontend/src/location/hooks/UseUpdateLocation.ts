import axiosInstance from '@/utils/axiosInstance';
import { Location } from '@/domain/entities/LocationEntity';

export const useUpdateLocation = () => {
  const updateLocation = async (location: Location) => {
    try {
      const locationData = {
        name: location.name,
        postalCode: location.postalCode,
        autonomous_community: location.autonomous_community,
        departments: location.departments,
      }
      
      const res = await axiosInstance.put(`/v1/location/update/${location.id}`, locationData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      return res.data;
    } catch (error: any) {
      if (error.response) {
        console.error("Error adding location:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    updateLocation,
  };
};
