import { Location } from "./LocationEntity";
export interface Room {
  id: string;
  name: string;
  address: string;
  location: number | Location;
}
