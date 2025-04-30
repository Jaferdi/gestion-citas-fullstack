import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateLocationDto } from '../infrastructure/dto/create-location.dto';
import { LocationRepositoryImpl } from '../infrastructure/repositories/location.repository.impl';
import { LocationEntity } from '../infrastructure/entities/location.entity';

@Injectable()
export class CreateLocationCase {
  constructor(private readonly locationRepository: LocationRepositoryImpl) {}

  async execute(locationDto: CreateLocationDto): Promise<LocationEntity> {
    const { name, postalCode, autonomous_community} = locationDto;
    const existingLocation =
      await this.locationRepository.getLocationBypostalCode(postalCode);
    if (existingLocation) {
      throw new HttpException(
        'Location already exists',
        HttpStatus.BAD_REQUEST,
      );
    }
    const newLocation = new LocationEntity();
    newLocation.name = name;
    newLocation.postalCode = postalCode;
    newLocation.autonomous_community = autonomous_community;

    return await this.locationRepository.createLocation(newLocation);
  }
}
