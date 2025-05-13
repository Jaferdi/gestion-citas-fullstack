import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateLocationDto } from '../infrastructure/dto/create-location.dto';
import { LocationRepositoryImpl } from '../infrastructure/repositories/location.repository.impl';
import { LocationEntity } from '../infrastructure/entities/location.entity';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
@Injectable()
export class CreateLocationCase {
  constructor(
    private readonly locationRepository: LocationRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(locationDto: CreateLocationDto): Promise<LocationEntity> {
    const { name, postalCode, autonomous_community, departments } = locationDto;
    const existingLocation =
      await this.locationRepository.getLocationBypostalCode(postalCode);
    if (existingLocation) {
      throw new HttpException(
        'Location already exists',
        HttpStatus.BAD_REQUEST,
      );
    }
    const departmentsFound =
      await this.departmentRepository.getDepartmentByIds(departments);

    if (!departmentsFound || departmentsFound.length === 0) {
      throw new HttpException(
        'Department not found',
        HttpStatus.NOT_FOUND,
      );
    }

    const newLocation = new CreateLocationDto();
    newLocation.name = name;
    newLocation.postalCode = postalCode;
    newLocation.autonomous_community = autonomous_community;
    newLocation.departments = departmentsFound.map(department => department.id);

    return await this.locationRepository.createLocation(newLocation);
  }
}
