import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { LocationRepositoryImpl } from '../infrastructure/repositories/location.repository.impl';
import { UpdateLocationDto } from '../infrastructure/dto/update-location.dto';
import { LocationEntity } from '../infrastructure/entities/location.entity';

@Injectable()
export class UpdateLocationUseCase {
  constructor(private readonly locationRepository: LocationRepositoryImpl) {}

  async execute(
    id: number,
    locationDto: UpdateLocationDto,
  ): Promise<LocationEntity> {
    const location = await this.locationRepository.getLocationById(id);
    if (!location) {
      throw new HttpException(
        `Location with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    const updatedlocation = await this.locationRepository.updateLocation(
      id,
      locationDto,
    );

    if (!updatedlocation) {
      throw new HttpException(
        `Failed to update location with id ${id}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    return updatedlocation;
  }
}
