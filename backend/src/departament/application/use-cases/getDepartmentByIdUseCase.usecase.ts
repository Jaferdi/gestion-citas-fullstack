import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
@Injectable()
export class GetDepartmentByIdUseCase {
  constructor(
    private readonly departmentRepository: DepartamentRepositoryImpl,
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
