export interface Staff {
  id: string;
  name: string;
  position: string;
  email: string;
  password: string;
  phoneNumber: string;
  photo: string;
  status: "active" | "inactive" | "suspended" | "retired";
  startTime: string;
  endTime: string;
  workDays: string[];
  departmentId: number;
  subdepartmentId: number;
}
