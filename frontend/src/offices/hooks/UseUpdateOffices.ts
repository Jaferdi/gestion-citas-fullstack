import axiosInstance from '@/utils/axiosInstance';
import { Office } from '@/domain/entities/OfficesEntity';

export const useUpdateOffice = () => {
  const updateOffice = async (office: Office) => {
    try {
      const officeData = {
        name: office.name,
        description: office.description,
        phone: office.phone,
        floor: office.floor,
        location: office.location,
        department: office.department,

      }
      
      const res = await axiosInstance.put(`/v1/offices/update/${office.id}`, officeData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      return res.data;
    } catch (error: any) {
      if (error.response) {
        console.error("Error updating office:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    updateOffice,
  };
};
