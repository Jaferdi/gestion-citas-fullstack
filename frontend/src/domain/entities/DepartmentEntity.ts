import { Office } from "./OfficesEntity";
import { SubDepartment } from "./SubdepartmentEntity";

export interface Department {
    id: string;
    name: string;
    description: string;
    phoneNumber: string;
    code?: string;
    offices?: Office[];
    subdepartments?: SubDepartment[];
}