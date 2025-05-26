import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { DepartmentRepositoryImpl } from 'src/departament/infrastructure/repositories/department.repository.impl';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/department.entity';

@Injectable()
export class GetDepartmentByIdWithRelationsUseCase {
  constructor(
    private readonly departmentRepository: DepartmentRepositoryImpl,
  ) {}

  async execute(id: number): Promise<DepartmentEntity> {
    if (!id) {
      throw new HttpException('Invalid department ID', HttpStatus.BAD_REQUEST);
    }

    const department =
      await this.departmentRepository.getDepartmentByIdWithRelations(id);
    if (!department) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }

    return department;
  }
}
