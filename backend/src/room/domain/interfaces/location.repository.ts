import { CreateLocationDto } from "../dto/create-room.dto";
import { UpdateLocationDto } from "../dto/update-room.dto";
import { LocationEntity } from "../entities/room.entity";

export interface LocationRepository {
  createLocation(location: CreateLocationDto): Promise<LocationEntity>;
  getAllLocation(): Promise<LocationEntity[]>;
  getLocationById(id: number): Promise<LocationEntity |null>;
  updateLocation(id: number, location: UpdateLocationDto): Promise<LocationEntity|null>;
  deleteLocationById(id: number): Promise<void>;
  getLocationBypostalCode(postalCode: string): Promise<LocationEntity | null>;
}