import axiosInstance from '@/utils/axiosInstance';
import { Department } from '@/domain/entities/DepartmentEntity'; // Asegúrate de tener este tipo definido

export const useAddDepartment = () => {
  const addDepartment = async (department: Department) => {
    try {
      const departmentData = {
        name: department.name,
        description: department.description,
        phoneNumber: department.phoneNumber,
      };

      const res = await axiosInstance.post('/v1/department/create', departmentData, {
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
    addDepartment,
  };
};
