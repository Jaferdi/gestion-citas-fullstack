import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { DepartamentRepository } from 'src/departament/domian/interfaces/departament.repository';
import { DepartmentEntity } from 'src/departament/domian/entities/departament.entity';

@Injectable()
export class GetDepartmentByIdWithRelationsUseCase {
  constructor(private readonly departmentRepository: DepartamentRepository) {}

  async execute(id: number): Promise<DepartmentEntity> {
    
    if (!id) {
      throw new HttpException('Invalid department ID', HttpStatus.BAD_REQUEST);
    }

    const department = await this.departmentRepository.getDepartmentByIdWithRelations(id);
    if (!department) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }

    return department;
  }
}
