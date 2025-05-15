import { Department } from "./DepartmentEntity";
import { Office } from "./OfficesEntity";

export interface Location {
  id: string;
  name: string;
  postalCode: string;
  autonomous_community: string;
  departments: number[] | Department[]; 
   offices?: Office[];
}