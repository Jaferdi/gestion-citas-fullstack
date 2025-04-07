import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateOfficeDto } from '../domain/dto/create-office.dto';
import { officeRepositoryImpl } from '../infrastructure/repositories/office.repository.impl';
import { OfficeEntity } from '../domain/entities/office.entity';
import { officeRepository } from '../domain/interfaces/office.repository';
import { LocationRepositoryImpl } from 'src/location/infrastructure/repositories/location.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';

@Injectable()
export class CreateOfficeCase {
  constructor(
    private readonly locationRepository: LocationRepositoryImpl,
    private readonly officeRepository: officeRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(officeDto: CreateOfficeDto): Promise<OfficeEntity> {
    const locationExist = await this.locationRepository.getLocationById(
      officeDto.location
    );
    if (!locationExist) {
      throw new HttpException(
        'Location does not exist',
        HttpStatus.BAD_REQUEST,
      );
    }
    const departmentExist = await this.departmentRepository.getDepartmentById(
      officeDto.department,
    );
    if (!departmentExist) {
      throw new HttpException(
        'Location does not exist',
        HttpStatus.BAD_REQUEST,
      );
    }

    const newOffice  = {
      ...officeDto,
      deparment: departmentExist?.id,
      location: locationExist?.id,
    };

    return await this.officeRepository.createOffice(newOffice);
  }
}
