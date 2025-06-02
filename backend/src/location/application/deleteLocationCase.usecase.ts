import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { LocationRepositoryImpl } from '../infrastructure/repositories/location.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class DeleteLocationCase {
  constructor(private readonly locationRepository: LocationRepositoryImpl) {}

  async execute(locationId: number): Promise<string> {
    try {
      const location =
        await this.locationRepository.getLocationById(locationId);

      if (!location) {
        throw new HttpException('Location not found', HttpStatus.NOT_FOUND);
      }

      await this.locationRepository.deleteLocationById(locationId);
      return 'Location deleted successfully';
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This location has been deleted by another user. Please reload the data and try again.',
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
