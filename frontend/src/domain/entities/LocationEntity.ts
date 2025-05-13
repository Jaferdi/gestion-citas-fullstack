import { Department } from "./DepartmentEntity";

export interface Location {
  id: string;
  name: string;
  postalCode: string;
  autonomous_community: string;
  departments: number[] | Department[]; 
}