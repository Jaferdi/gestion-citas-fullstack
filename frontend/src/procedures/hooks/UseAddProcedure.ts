import axiosInstance from '@/utils/axiosInstance';
import { ProceduresEntity } from '@/domain/entities/ProceduresEntity';

export const useAddProcedures = () => {
  const addProcedures = async (procedures: ProceduresEntity) => {
    try {
      const proceduresData = {
        name: procedures.title,
        description: procedures.description,
        requiredFiles: procedures.requiredFiles,
        priority: procedures.priority,
        cost: procedures.cost,
        availability: procedures.availability,
        subdepartment: procedures.subdepartment,
        department: procedures.department,
      };

      const res = await axiosInstance.post('/v1/procedures/create', proceduresData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      return res.data;
    } catch (error: any) {
      if (error.response) {
        console.error("Error adding procedures:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("No response received from server:", error.request);
      } else {
        console.error("Error during request setup:", error.message);
      }
      throw error;
    }
  };

  return {
    addProcedures,
  };
};
