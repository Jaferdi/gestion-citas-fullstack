export interface Procedures {
    id: string;
    title: string;
    description: string;
    requiredFiles: string[];
    priority: string;
    cost: number;
    availability?: string;
    department?: number;
    subdepartment?: number;
}
