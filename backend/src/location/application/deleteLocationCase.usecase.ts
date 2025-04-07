import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { LocationRepositoryImpl } from '../infrastructure/repositories/location.repository.impl';

@Injectable()
export class DeleteLocationCase {
  constructor(private readonly locationRepository: LocationRepositoryImpl) {}

  async execute(locationId: number): Promise<string> {
    const location = await this.locationRepository.getLocationById(locationId);
    
    if (!location) {
      throw new HttpException('Location not found', HttpStatus.NOT_FOUND);
    }

    await this.locationRepository.deleteLocationById(locationId);
    return 'Location deleted successfully';
  }
}
