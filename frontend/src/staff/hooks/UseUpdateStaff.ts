import axiosInstance from '@/utils/axiosInstance';
import { Staff } from '@/domain/entities/StaffEntity';

export const useUpdateStaff = () => {
  const updateStaff = async (staff: Staff) => {
    try {
      const staffData = {
        name: staff.name,
        position: staff.position,
        email: staff.email,
        phoneNumber: staff.phoneNumber,
        photo: staff.photo,
        status: staff.status,
        startTime: staff.startTime,
        endTime: staff.endTime,
        workDays: staff.workDays,
        departmentId: staff.departmentId,
        subdepartmentId: staff.subdepartmentId,
      };

      const res = await axiosInstance.put(`/v1/staff/update/${staff.id}`, staffData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      return res.data;
    } catch (error: any) {
      console.error("Error updating staff:", error.response?.data ?? error.message);
      throw error;
    }
  };

  return {
    updateStaff,
  };
};
