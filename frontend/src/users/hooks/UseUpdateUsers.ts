import axiosInstance from '@/utils/axiosInstance';
import { UsersEntity } from '@/domain/entities/UsersEntity';
export const useUpdateUsers = () => {
  const updateUsers = async (user: UsersEntity) => {
    try {
      const usersData = {
        id: user.id,
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        phoneNumber: user.phoneNumber,
        dni: user.dni,
        password: user.password,
      };
      
      const res = await axiosInstance.put(`/v1/users/update/${user.id}`, usersData, {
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
    updateUsers,
  };
};
