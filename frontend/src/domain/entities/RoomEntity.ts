import { Office } from "./OfficesEntity";
export interface Room {
  id: string;
  name: string;
  address: string;
  office: number | Office;
  location?: number | Office;
}
