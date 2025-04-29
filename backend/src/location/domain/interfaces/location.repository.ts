import { CreateLocationDto } from '../../infrastructure/dto/create-location.dto';
import { UpdateLocationDto } from '../../infrastructure/dto/update-location.dto';
import { LocationEntity } from '../../infrastructure/entities/location.entity';

export interface LocationRepository {
  createLocation(location: CreateLocationDto): Promise<LocationEntity>;
  getAllLocationpaginated(
    page,
    limit,
  ): Promise<{
    data: LocationEntity[];
    total: number;
    page: number;
    lastPage: number;
  }>;
  getAllLocation(): Promise<LocationEntity[]>;
  getLocationById(id: number): Promise<LocationEntity | null>;
  updateLocation(
    id: number,
    location: UpdateLocationDto,
  ): Promise<LocationEntity | null>;
  deleteLocationById(id: number): Promise<void>;
  getLocationBypostalCode(postalCode: string): Promise<LocationEntity | null>;
}
