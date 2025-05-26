import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateProcedureDto } from '../../infrastructure/dto/create-procedures.dto';
import { ProceduresRepositoryImpl } from '../../infrastructure/repositories/procedures.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { ProceduresEntity } from '../../infrastructure/entities/procedures.entity';
import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class CreateProcedureUseCase {
  constructor(
    private readonly procedureRepository: ProceduresRepositoryImpl,
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
  ) {}

  async execute(procedureDto: CreateProcedureDto): Promise<ProceduresEntity> {
    try {
      // Validate staff existence
      if (procedureDto.staff) {
        const staff = await this.staffRepository.getStaffById(
          procedureDto.staff,
        );
        if (!staff) {
          throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
        }
      }

      // Validate department existence
      if (procedureDto.department) {
        const department = await this.departmentRepository.getDepartmentById(
          procedureDto.department,
        );
        if (!department) {
          throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
        }
      }

      // Validate subdepartment existence
      if (procedureDto.subDepartment) {
        const subDepartment =
          await this.subDepartmentRepository.getSubDepartmentById(
            procedureDto.subDepartment,
          );
        if (!subDepartment) {
          throw new HttpException(
            'SubDepartment not found',
            HttpStatus.NOT_FOUND,
          );
        }
      }

      return await this.procedureRepository.createProcedures(procedureDto);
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
