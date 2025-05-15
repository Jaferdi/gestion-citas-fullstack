import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateOfficeDto } from '../infrastructure/dto/create-office.dto';
import { officeRepositoryImpl } from '../infrastructure/repositories/office.repository.impl';
import { OfficeEntity } from '../infrastructure/entities/office.entity';
import { LocationRepositoryImpl } from 'src/location/infrastructure/repositories/location.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class CreateOfficeCase {
  constructor(
    private readonly locationRepository: LocationRepositoryImpl,
    private readonly officeRepository: officeRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(officeDto: CreateOfficeDto): Promise<OfficeEntity> {
    try {
      const location =
        await this.locationRepository.getLocationByIdWithDepartments(
          officeDto.location,
        );

      if (!location) {
        throw new HttpException(
          'Location does not exist',
          HttpStatus.BAD_REQUEST,
        );
      }

      const department = await this.departmentRepository.getDepartmentById(
        officeDto.department,
      );

      if (!department) {
        throw new HttpException(
          'Department does not exist',
          HttpStatus.BAD_REQUEST,
        );
      }

      const departmentIds = location.departments.map((dept) => dept.id);
      if (!departmentIds.includes(officeDto.department)) {
        throw new HttpException(
          'This location does not belong to the selected department',
          HttpStatus.BAD_REQUEST,
        );
      }

      const newOffice = {
        ...officeDto,
        department: department.id,
        location: location.id,
      };

      return await this.officeRepository.createOffice(newOffice);
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This office has been created by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Office not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
