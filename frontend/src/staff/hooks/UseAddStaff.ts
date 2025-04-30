import axiosInstance from '@/utils/axiosInstance';
import { Staff } from '@/domain/entities/StaffEntity';

export const useAddStaff = () => {
  const addStaff = async (staff: Staff) => {
    try {
      const staffData = {
        name: staff.name,
        position: staff.position,
        email: staff.email,
        password: staff.password,
        phoneNumber: staff.phoneNumber,
        photo: staff.photo,
        status: staff.status,
        startTime: staff.startTime,
        endTime: staff.endTime,
        workDays: staff.workDays,
        departmentId: staff.departmentId,
        subdepartmentId: staff.subdepartmentId,
      };

      const res = await axiosInstance.post('/v1/staff/create', staffData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      return res.data;
    } catch (error: any) {
      console.error("Error adding staff:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    addStaff,
  };
};
