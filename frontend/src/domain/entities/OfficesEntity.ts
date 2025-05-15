import { Location } from "./LocationEntity";
import { Department } from "./DepartmentEntity";
import { Room } from "./RoomEntity";
export interface Office {
  id: string;
  name: string;
  description: string;
  phone: string;
  floor: string;
  location: Location | number | string | null;
  department: number | Department;
  room?: number[] |Room[];
}
