import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';

@Injectable()
export class DeleteSubDepartmentCase {
  constructor(
    private readonly subdepartmentRepository: SubDepartmentRepositoryImpl,
  ) {}

  async execute(departmentId: number): Promise<string> {
    const subDepartmentExists =
      await this.subdepartmentRepository.getSubDepartmentById(departmentId);
    if (!subDepartmentExists) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }
    await this.subdepartmentRepository.deleteSubDepartmentById(departmentId);
    return 'SubDepartment deleted successfully';
  }
}
