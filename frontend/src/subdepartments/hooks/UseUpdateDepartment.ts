import axiosInstance from '@/utils/axiosInstance';
import { SubDepartment } from '@/domain/entities/SubdepartmentEntity';

export const useUpdateSubDepartment = () => {
  const updateSubDepartment = async (subDepartment: SubDepartment) => {
    try {
      const subDepartmentData = {
        name: subDepartment.name,
        description: subDepartment.description,
        phoneNumber: subDepartment.phoneNumber,
        departmentId: subDepartment.departmentId,
      };

      const res = await axiosInstance.put(`/v1/department/update/${subDepartment.id}`, subDepartmentData, {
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
    updateSubDepartment,
  };
};
