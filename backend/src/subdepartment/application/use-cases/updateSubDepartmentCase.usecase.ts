import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { UpdateSubDepartmentDto } from 'src/subdepartment/infrastructure/dto/update-subdepartment.dto';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class UpdateSubDepartmentUseCase {
  constructor(
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(
    id: number,
    updateSubDepartmentDto: UpdateSubDepartmentDto,
  ): Promise<SubDepartmentEntity> {
    try {
      const subdepartment =
        await this.subDepartmentRepository.getSubDepartmentById(id);

      if (!subdepartment) {
        throw new HttpException(
          `SubDepartment with id ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }

      if (updateSubDepartmentDto.department) {
        const departmentExists =
          await this.departmentRepository.getDepartmentById(
            updateSubDepartmentDto.department,
          );

        if (!departmentExists) {
          throw new HttpException(
            `Department with id ${updateSubDepartmentDto.department} not found`,
            HttpStatus.BAD_REQUEST,
          );
        }
      }

      const updatedSubDepartment =
        await this.subDepartmentRepository.updateSubDepartment(id, {
          ...updateSubDepartmentDto,
          department:
            updateSubDepartmentDto.department ?? subdepartment.department?.id,
        });

      if (!updatedSubDepartment) {
        throw new HttpException(
          `Failed to update subDepartment with id ${id}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return updatedSubDepartment;
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This subdepartment has been modified by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException(
          'SubDepartment not found',
          HttpStatus.NOT_FOUND,
        );
      }
      throw error;
    }
  }
}
