import axiosInstance from '@/utils/axiosInstance';
import { ProceduresEntity } from '@/domain/entities/ProceduresEntity';

export const useUpdateProcedure = () => {
  const updateProcedure = async (procedure: ProceduresEntity) => {
    try {
      const procedureData = {
        name: procedure.title,
        description: procedure.description,
        requiredFiles: procedure.requiredFiles,
        priority: procedure.priority,
        cost: procedure.cost,
        availability: procedure.availability,
        subdepartment: procedure.subdepartment,
        department: procedure.department,
      };
      
      const res = await axiosInstance.put(`/v1/procedures/update/${procedure.id}`, procedureData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      return res.data;
    } catch (error: any) {
      if (error.response) {
        console.error("Error updating procedure:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    updateProcedure,
  };
};