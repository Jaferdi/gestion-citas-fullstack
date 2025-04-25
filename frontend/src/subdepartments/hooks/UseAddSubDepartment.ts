import axiosInstance from '@/utils/axiosInstance';
import { SubDepartment } from '@/domain/entities/SubdepartmentEntity'; // Asegúrate de tener este tipo definido

export const useAddSubDepartment = () => {
  const addSubDepartment = async (subdepartment: SubDepartment) => {
    try {
      const subdepartmentData = {
        name: subdepartment.name,
        description: subdepartment.description,
        phoneNumber: subdepartment.phoneNumber,
        departmentId: subdepartment.departmentId,
      };

      const res = await axiosInstance.post('/v1/department/create', subdepartmentData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      return res.data;
    } catch (error: any) {
      if (error.response) {
        console.error("Error adding department:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    addSubDepartment,
  };
};
