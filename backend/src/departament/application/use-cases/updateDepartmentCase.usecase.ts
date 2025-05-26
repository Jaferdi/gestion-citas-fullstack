import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DepartmentRepositoryImpl } from 'src/departament/infrastructure/repositories/department.repository.impl';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/department.entity';
import { UpdateDepartmentDto } from 'src/departament/infrastructure/dto/update-department.dto';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class UpdateDepartmentUseCase {
  constructor(
    private readonly departmentRepository: DepartmentRepositoryImpl,
  ) {}

  async execute(
    id: number,
    updateDepartmentDto: UpdateDepartmentDto,
  ): Promise<DepartmentEntity | null> {
    try {
      const department = await this.departmentRepository.getDepartmentById(id);

      if (!department) {
        throw new HttpException(
          `Deparment with id ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }

      return await this.departmentRepository.updateDepartment(
        id,
        updateDepartmentDto,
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
