import axiosInstance from '@/utils/axiosInstance';
import { Department } from '@/domain/entities/DepartmentEntity';

export const useUpdateDepartment = () => {
  const updateDepartment = async (department: Department) => {
    try {
      const departmentData = {
        name: department.name,
        description: department.description,
        phoneNumber: department.phoneNumber,
        
      };

      const res = await axiosInstance.put(`/v1/department/update/${department.id}`, departmentData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      return res.data;
    } catch (error: any) {
      if (error.response) {
        console.error("Error updating department:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    updateDepartment,
  };
};
