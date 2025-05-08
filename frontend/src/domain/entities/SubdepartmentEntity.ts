import { Department } from "./DepartmentEntity";

export interface SubDepartment {
  id: string;
  name: string;
  description: string;
  phoneNumber: string;
  code?: string;
  department?: number | Department;
}