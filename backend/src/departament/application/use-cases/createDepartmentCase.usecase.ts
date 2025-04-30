import { Injectable } from '@nestjs/common';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { CreateDepartamentDto } from 'src/departament/infrastructure/dto/create-departament.dto';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { CodeGenerationService } from 'src/commons/infrastructure/services/code-generation.service';

@Injectable()
export class CreateDepartmentCase {
  constructor(
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly codeGenerationService: CodeGenerationService,
  ) {}

  async execute(
    createDepartmentDto: CreateDepartamentDto,
  ): Promise<DepartmentEntity> {
    const code =
      await this.codeGenerationService.generateUniqueCode('department');
    return await this.departmentRepository.createDepartment({
      ...createDepartmentDto,
      code,
    });
  }
}
