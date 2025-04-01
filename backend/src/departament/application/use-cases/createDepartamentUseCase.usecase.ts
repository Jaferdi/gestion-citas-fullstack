import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { CreateDepartamentDto } from 'src/departament/domian/dto/create-departament.dto';
import { DepartmentEntity } from 'src/departament/domian/entities/departament.entity';

@Injectable()
export class CreateDepartmentUseCase {
  constructor(
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(createDepartmentDto: CreateDepartamentDto): Promise<DepartmentEntity> {
    const codeExist = createDepartmentDto.code ? await this.departmentRepository.getDepartmentBycode(createDepartmentDto.code):null;
    if (codeExist) {
      throw new HttpException('Department code already exists', HttpStatus.BAD_REQUEST);
    }
    return await this.departmentRepository.createDepartament(createDepartmentDto);
  }
}
