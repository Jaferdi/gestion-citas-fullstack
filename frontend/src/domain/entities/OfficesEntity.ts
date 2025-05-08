import { Location } from "./LocationEntity";
import { Department } from "./DepartmentEntity";
export interface Office {
  id: string;
  name: string;
  description: string;
  phone: string;
  floor: string;
  location: Location | number | string | null;
  department: number | Department;
}
