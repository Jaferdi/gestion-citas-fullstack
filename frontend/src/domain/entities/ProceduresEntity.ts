export interface ProceduresEntity {
    id: string;
    title: string;
    description: string;
    requiredFiles: string[];
    priority: string;
    cost: string;
    availability: string;
    department: number;
    subdepartment: number;
    createdAt: string;
    updatedAt: string;
}
