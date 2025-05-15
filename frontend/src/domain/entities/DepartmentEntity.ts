import { Location } from "./LocationEntity";
import { SubDepartment } from "./SubdepartmentEntity";

export interface Department {
    id: string;
    name: string;
    description: string;
    phoneNumber: string;
    code?: string;
    locations?: Location[];
    subdepartments?: SubDepartment[];
}