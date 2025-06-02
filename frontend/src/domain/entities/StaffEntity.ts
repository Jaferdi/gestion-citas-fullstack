import { Department } from "./DepartmentEntity";
import { Room } from "./RoomEntity";
import { SubDepartment } from "./SubdepartmentEntity";

export interface Staff {
  id: string;
  name: string;
  position: string;
  email: string;
  password: string;
  phoneNumber: string;
  photo?: string;
  status?: string;
  startTime: string;
  endTime: string;
  workDays: string[];
  department?: number | Department;
  subdepartment?: number | SubDepartment;
  rooms?: number[] | Room;
}
