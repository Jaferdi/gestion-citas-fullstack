import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { UpdateDepartamentDto } from 'src/departament/infrastructure/dto/update-departament.dto';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class UpdateDepartmentCase {
  constructor(
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(
    id: number,
    updataDepartmentDto: UpdateDepartamentDto,
  ): Promise<DepartmentEntity | null> {
    try {
      const departament = await this.departmentRepository.getDepartmentById(id);

      if (!departament) {
        throw new HttpException(
          `Deparment with id ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }

      return await this.departmentRepository.updateDepartment(
        id,
        updataDepartmentDto,
      );
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This department has been modified by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
