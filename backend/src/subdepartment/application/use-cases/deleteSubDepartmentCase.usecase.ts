import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class DeleteSubDepartmentUseCase {
  constructor(
    private readonly subdepartmentRepository: SubDepartmentRepositoryImpl,
  ) {}

  async execute(departmentId: number): Promise<string> {
    try {
      const subDepartmentExists =
        await this.subdepartmentRepository.getSubDepartmentById(departmentId);
      if (!subDepartmentExists) {
        throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
      }
      await this.subdepartmentRepository.deleteSubDepartmentById(departmentId);
      return 'SubDepartment deleted successfully';
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This subdepartment has been deleted by another user. Please reload the data and try again.',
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
