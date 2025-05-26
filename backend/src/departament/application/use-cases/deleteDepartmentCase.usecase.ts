import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class DeleteDepartmentUseCase {
  constructor(
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(departmentId: number): Promise<string> {
    try {
      const departamentExists =
        await this.departmentRepository.getDepartmentById(departmentId);
      if (!departamentExists) {
        throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
      }
      await this.departmentRepository.deleteDepartmentById(departmentId);
      return 'Department deleted successfully';
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This department has been deleted by another user. Please reload the data and try again.',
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
