import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { DepartmentRepositoryImpl } from 'src/departament/infrastructure/repositories/department.repository.impl';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/department.entity';

@Injectable()
export class GetAllDepartmentWithRelationsUseCase {
  constructor(
    private readonly departmentRepository: DepartmentRepositoryImpl,
  ) {}
  async execute(): Promise<DepartmentEntity[]> {
    const departments =
      await this.departmentRepository.getAllDepartmentWithRelations();

    if (!departments || departments.length === 0) {
      throw new HttpException('No departments found', HttpStatus.NOT_FOUND);
    }

    return departments;
  }
}
