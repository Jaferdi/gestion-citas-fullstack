import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';

@Injectable()
export class GetAllDepartmentsUseCase {
  constructor(private readonly departmentRepository: DepartamentRepositoryImpl) {}

  async execute(): Promise<DepartmentEntity[]> {
    const departments = await this.departmentRepository.getAllDepartment();

    if (!departments || departments.length === 0) {
      throw new HttpException('No departments found', HttpStatus.NOT_FOUND);
    }

    return departments;
  }
}
