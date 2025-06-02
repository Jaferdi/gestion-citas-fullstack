import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { LocationRepositoryImpl } from '../infrastructure/repositories/location.repository.impl';
import { UpdateLocationDto } from '../infrastructure/dto/update-location.dto';
import { LocationEntity } from '../infrastructure/entities/location.entity';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class UpdateLocationUseCase {
  constructor(private readonly locationRepository: LocationRepositoryImpl) {}

  async execute(
    id: number,
    locationDto: UpdateLocationDto,
  ): Promise<LocationEntity> {
    try {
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
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This location has been modified by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Location not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
