import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DepartmentRepositoryImpl } from 'src/departament/infrastructure/repositories/department.repository.impl';
import { CreateDepartmentDto } from 'src/departament/infrastructure/dto/create-department.dto';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/department.entity';
import { CodeGenerationService } from 'src/commons/infrastructure/services/code-generation.service';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class CreateDepartmentUseCase {
  constructor(
    private readonly departmentRepository: DepartmentRepositoryImpl,
    private readonly codeGenerationService: CodeGenerationService,
  ) {}

  async execute(
    createDepartmentDto: CreateDepartmentDto,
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
