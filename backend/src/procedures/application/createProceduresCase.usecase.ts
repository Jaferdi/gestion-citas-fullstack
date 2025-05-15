import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateProcedureDto } from '../infrastructure/dto/create-procedures.dto';
import { ProceduresRepositoryImpl } from '../infrastructure/repositories/procedures.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { ProceduresEntity } from '../infrastructure/entities/procedures.entity';
import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class CreateProcedureCase {
  constructor(
    private readonly procedureRepository: ProceduresRepositoryImpl,
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
  ) {}

  async execute(procedureDto: CreateProcedureDto): Promise<ProceduresEntity> {
    try {
      const department = await this.departmentRepository.getDepartmentById(
        procedureDto.department,
      );
      if (!department) {
        throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
      }

      const subdepartment =
        await this.subDepartmentRepository.getSubDepartmentById(
          procedureDto.subdepartment,
        );
      if (!subdepartment) {
        throw new HttpException('Subdeparment not found', HttpStatus.NOT_FOUND);
      }

      if (subdepartment.department?.id !== department.id) {
        throw new HttpException(
          'Subdepartment does not belong to the specified department',
          HttpStatus.BAD_REQUEST,
        );
      }

      const procedure = await this.procedureRepository.createProcedures({
        ...procedureDto,
        department: department.id,
        subdepartment: subdepartment.id,
      });

      if (!procedure) {
        throw new HttpException(
          'Cannot create procedure',
          HttpStatus.BAD_REQUEST,
        );
      }

      return procedure;
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This procedure has been created by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Procedure not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
