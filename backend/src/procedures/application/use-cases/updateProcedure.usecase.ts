import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ProceduresRepositoryImpl } from '../../infrastructure/repositories/procedures.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import { ProceduresEntity } from '../../infrastructure/entities/procedures.entity';
import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';
import { UpdateProcedureDto } from '../../infrastructure/dto/update-procedures.dto';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class UpdateProcedureUseCase {
  constructor(
    private readonly procedureRepository: ProceduresRepositoryImpl,
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
  ) {}

  async execute(
    id: number,
    procedureDto: UpdateProcedureDto,
  ): Promise<ProceduresEntity> {
    try {
      const procedure = await this.procedureRepository.getProcedureById(id);
      if (!procedure) {
        throw new HttpException('Procedure not found', HttpStatus.NOT_FOUND);
      }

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

      const updatedProcedure = await this.procedureRepository.updateProcedures(
        id,
        procedureDto,
      );

      if (!updatedProcedure) {
        throw new HttpException(
          'Failed to update procedure',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return updatedProcedure;
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This procedure has been modified by another user. Please reload the data and try again.',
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
