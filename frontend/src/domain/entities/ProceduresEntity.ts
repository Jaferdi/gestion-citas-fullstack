import { Department } from "./DepartmentEntity";
import { SubDepartment } from "./SubdepartmentEntity";

export interface Procedures {
    id: string;
    title: string;
    description: string;
    requiredFiles: string[];
    priority: string;
    cost: number;
    availability?: string;
    department?: number | Department;
    subdepartment?: number |SubDepartment;
}
