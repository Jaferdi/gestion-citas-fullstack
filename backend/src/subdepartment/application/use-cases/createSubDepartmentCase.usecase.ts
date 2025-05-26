import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';
import { CreateSubDepartmentDto } from 'src/subdepartment/infrastructure/dto/create-subdepartment.dto';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { CodeGenerationService } from 'src/commons/infrastructure/services/code-generation.service';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';
@Injectable()
export class CreateSubDepartmentUseCase {
  constructor(
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly codeGenerationService: CodeGenerationService,
  ) {}

  async execute(
    createSubDepartmentDto: CreateSubDepartmentDto,
  ): Promise<SubDepartmentEntity> {
    try {
      const department = await this.departmentRepository.getDepartmentById(
        createSubDepartmentDto.department,
      );

      if (!department) {
        throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
      }

      try {
        const code =
          await this.codeGenerationService.generateUniqueCode('subdepartment');
        return await this.subDepartmentRepository.createSubDepartment({
          ...createSubDepartmentDto,
          department: department.id,
          code,
        });
      } catch (error) {
        throw new HttpException(
          'Error generating subdepartment code: ' + error.message,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This subdepartment has been created by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException(
          'SubDepartment not found',
          HttpStatus.NOT_FOUND,
        );
      }
      throw error;
    }
  }
}
