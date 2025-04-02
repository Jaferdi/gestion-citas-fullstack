import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ProceduresRepositoryImpl } from '../infrastructure/repositories/procedures.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import { ProceduresEntity } from '../domain/entities/procedures.entity';
import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';
import { UpdateProcedureDto } from '../domain/dto/update-procedures.dto';

@Injectable()
export class UpdateProcedureUseCase {
  constructor(
    private readonly procedureRepository: ProceduresRepositoryImpl,
    private readonly userRepository: UserRepositoryImpl,
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
  ) {}

  async execute(
    id: number,
    procedureDto: UpdateProcedureDto,
  ): Promise<ProceduresEntity> {
    const procedure = await this.procedureRepository.getProceduresById(id);
    if (!procedure) {
      throw new HttpException(
        `Procedure with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    let departmentId = procedure.department?.id;
    if (procedureDto.departmentId) {
      const department = await this.departmentRepository.getDepartmentById(
        procedureDto.departmentId,
      );
      if (!department) {
        throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
      }
      departmentId = department.id;
    }

    let subdepartmentId = procedure.subdepartment?.id;
    if (procedureDto.subdepartmentId) {
      const subdepartment =
        await this.subDepartmentRepository.getSubDepartmentById(
          procedureDto.subdepartmentId,
        );
      if (!subdepartment) {
        throw new HttpException(
          'SubDepartment not found',
          HttpStatus.NOT_FOUND,
        );
      }
      subdepartmentId = subdepartment.id;
    }

    let userId = procedure.user?.id;
    if (procedureDto.userId) {
      const user = await this.userRepository.getUserById(procedureDto.userId);
      if (!user) {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }
      userId = user.id;
    }

    let staffId = procedure.staff?.id;
    if (procedureDto.staffId) {
      const staff = await this.staffRepository.getStaffById(
        procedureDto.staffId,
      );
      if (!staff) {
        throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
      }
      staffId = staff.id;
    }

    const updatedData = {
      ...procedureDto,
      department: departmentId,
      subdepartment: subdepartmentId,
      user: userId,
      staff: staffId,
    };

    const updatedProcedure = await this.procedureRepository.updateProcedures(
      id,
      updatedData,
    );
    if (!updatedProcedure) {
      throw new HttpException(
        `Failed to update Procedure with id ${id}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    return updatedProcedure;
  }
}
