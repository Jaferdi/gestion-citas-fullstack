import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { CreateDepartamentDto } from 'src/departament/infrastructure/dto/create-departament.dto';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { CodeGenerationService } from 'src/commons/infrastructure/services/code-generation.service';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class CreateDepartmentCase {
  constructor(
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly codeGenerationService: CodeGenerationService,
  ) {}

  async execute(
    createDepartmentDto: CreateDepartamentDto,
  ): Promise<DepartmentEntity> {
    try {
      const code =
        await this.codeGenerationService.generateUniqueCode('department');
      return await this.departmentRepository.createDepartment({
        ...createDepartmentDto,
        code,
      });
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This department has been created by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException(
          'Departamento no encontrado',
          HttpStatus.NOT_FOUND,
        );
      }
      throw error;
    }
  }
}
