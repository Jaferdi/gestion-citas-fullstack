import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/department.entity';
import { DepartmentRepositoryImpl } from 'src/departament/infrastructure/repositories/department.repository.impl';
@Injectable()
export class GetDepartmentByIdUseCase {
  constructor(
    private readonly departmentRepository: DepartmentRepositoryImpl,
  ) {}

  async execute(id: number): Promise<DepartmentEntity> {
    if (!id) {
      throw new HttpException('Invalid department ID', HttpStatus.BAD_REQUEST);
    }
    const department = await this.departmentRepository.getDepartmentById(id);

    if (!department) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }

    return department;
  }
}
