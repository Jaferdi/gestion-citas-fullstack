import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { DepartamentRepository } from 'src/departament/domian/interfaces/departament.repository';
import { DepartmentEntity } from 'src/departament/domian/entities/departament.entity';

@Injectable()
export class GetAllDepartmentWithRelationsUseCase {
  constructor(private readonly departmentRepository: DepartamentRepository) {}
  async execute(): Promise<DepartmentEntity[]> {
    const departments =
      await this.departmentRepository.getAllDepartmentWithRelations();

    if (!departments || departments.length === 0) {
      throw new HttpException('No departments found', HttpStatus.NOT_FOUND);
    }

    return departments;
  }
}
