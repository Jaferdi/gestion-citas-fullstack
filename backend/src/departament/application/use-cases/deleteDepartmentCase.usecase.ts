import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';

@Injectable()
export class DeleteDepartmentCase {
  constructor(
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(departmentId: number): Promise<string> {
    const departamentExists =
      await this.departmentRepository.getDepartmentById(departmentId);
    if (!departamentExists) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }
    await this.departmentRepository.deleteDepartmentById(departmentId);
    return 'Department deleted successfully';
  }
}
