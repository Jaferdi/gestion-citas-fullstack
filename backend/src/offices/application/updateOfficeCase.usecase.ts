import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { officeRepositoryImpl } from '../infrastructure/repositories/office.repository.impl';
import { UpdateOfficeDto } from '../infrastructure/dto/update-office.dto';
import { OfficeEntity } from '../infrastructure/entities/office.entity';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { LocationRepositoryImpl } from 'src/location/infrastructure/repositories/location.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class UpdateOfficeUseCase {
  constructor(
    private readonly locationRepository: LocationRepositoryImpl,
    private readonly officeRepository: officeRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(id: number, officeDto: UpdateOfficeDto): Promise<OfficeEntity> {
    try {
      const office = await this.officeRepository.getOfficeById(id);
      if (!office) {
        throw new HttpException(
          `Office with id ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }

      if (officeDto.department) {
        const department = await this.departmentRepository.getDepartmentById(
          officeDto.department,
        );
        if (!department) {
          throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
        }
      }

      if (officeDto.location) {
        const location = await this.locationRepository.getLocationById(
          officeDto.location,
        );
        if (!location) {
          throw new HttpException('Location not found', HttpStatus.NOT_FOUND);
        }
      }

      const updatedData = {
        ...officeDto,
        department: officeDto.department ?? office.department?.id,
        location: officeDto.location ?? office.location?.id,
      };

      const updatedOffice = await this.officeRepository.updateOffice(
        id,
        updatedData,
      );
      if (!updatedOffice) {
        throw new HttpException(
          `Failed to update staff with id ${id}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      return updatedOffice;
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This office has been modified by another user. Please reload the data and try again.',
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
