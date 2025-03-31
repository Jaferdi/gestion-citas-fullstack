import { Injectable } from '@nestjs/common';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { CreateDepartamentDto } from 'src/departament/domian/dto/create-departament.dto';
import { DepartmentEntity } from 'src/departament/domian/entities/departament.entity';
import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';

@Injectable()
export class CreateDepartmentUseCase {
  constructor(
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly staffRepository: StaffRepositoryImpl, 
  ) {}

  async execute(createDepartmentDto: CreateDepartamentDto): Promise<DepartmentEntity> {
  
    return await this.departmentRepository.createDepartament(createDepartmentDto);
  }
}
