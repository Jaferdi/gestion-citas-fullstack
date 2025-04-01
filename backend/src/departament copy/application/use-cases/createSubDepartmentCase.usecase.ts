import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { SubDepartmentEntity } from 'src/departament copy/domian/entities/subdepartament.entity';
import { CreateSubDepartmentDto } from 'src/departament copy/domian/dto/create-subdepartment.dto';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/departament copy/infrastructure/repositories/subDepartment.repository.impl';
@Injectable()
export class CreateSubDepartmentCase {
  constructor(
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(
    createSubDepartmentDto: CreateSubDepartmentDto,
  ): Promise<SubDepartmentEntity> {
    const department = await this.departmentRepository.getDepartmentById(
      createSubDepartmentDto.departmentId,
    );

    if (!department) {
       throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }

    const subDepartment = await this.subDepartmentRepository.createSubDepartment({
      ...createSubDepartmentDto,
      departmentId: department.id,
    });

    if (!subDepartment) {
      throw new HttpException('Cannot create sub-department', HttpStatus.BAD_REQUEST);
    }
    return subDepartment;
  }
}
