import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';
import { UpdateStaffDto } from '../domain/dto/update-staff.dto';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { StaffEntity } from '../domain/entities/staff.entity';
import { SubDepartmentRepositoryImpl } from 'src/departament copy/infrastructure/repositories/subDepartment.repository.impl';

@Injectable()
export class UpdateStaffUseCase {
  constructor(
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subdepartmentRepository: SubDepartmentRepositoryImpl,
  ) {}

  async execute(id: number, staffDto: UpdateStaffDto): Promise<StaffEntity> {
    const staff = await this.staffRepository.getStaffById(id);
    if (!staff) {
      throw new HttpException(
        `Staff with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    const departamentExist = staffDto.department
      ? await this.departmentRepository.getDepartmentById(staffDto.department)
      : undefined;
    if (!departamentExist) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }
    const subdepartmentExist = staffDto.subdepartment
      ? await this.subdepartmentRepository.getSubDepartmentById(
          staffDto.subdepartment,
        )
      : undefined;

    if (!subdepartmentExist) {
      throw new HttpException('SubDepartment not found', HttpStatus.NOT_FOUND);
    }
    let password = staff.password;
    if (staffDto.password) {
      password = await bcrypt.hash(staffDto.password, 10);
    }

    const updatedData = {
      ...staffDto,
      password,
      department: departamentExist.id,
      subdepartment : subdepartmentExist.id
    };

    const updatedStaff = await this.staffRepository.updateStaff(
      id,
      updatedData,
    );
    if (!updatedStaff) {
      throw new HttpException(
        `Failed to update staff with id ${id}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    return updatedStaff;
  }
}
