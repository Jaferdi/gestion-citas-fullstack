import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { officeRepositoryImpl } from '../infrastructure/repositories/office.repository.impl';
import { UpdateOfficeDto } from '../domain/dto/update-office.dto';
import { OfficeEntity } from '../domain/entities/office.entity';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { LocationRepositoryImpl } from 'src/location/infrastructure/repositories/location.repository.impl';

@Injectable()
export class UpdateLocationUseCase {
  constructor(private readonly locationRepository: LocationRepositoryImpl,
      private readonly officeRepository: officeRepositoryImpl,
      private readonly departmentRepository: DepartamentRepositoryImpl) {}

  async execute(
    id: number,
    officeDto: UpdateOfficeDto,
  ): Promise<OfficeEntity> {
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
      const location =
        await this.locationRepository.getLocationById(
          officeDto.location,
        );
      if (!location) {
        throw new HttpException(
          'Location not found',
          HttpStatus.NOT_FOUND,
        );
      }
    }

    const updatedData = {
      ...officeDto,
      department: officeDto.department ?? office.department?.id,
      location: officeDto.location ?? office.location.id,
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
  }
}
