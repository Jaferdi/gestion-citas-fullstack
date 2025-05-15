import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';
import { UpdateStaffDto } from '../infrastructure/dto/update-staff.dto';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { StaffEntity } from '../infrastructure/entities/staff.entity';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { RoomRepositoryImpl } from 'src/room/infrastructure/repositories/room.repository.impl';
import { RoomEntity } from 'src/room/infrastructure/entities/room.entity';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class UpdateStaffUseCase {
  constructor(
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subdepartmentRepository: SubDepartmentRepositoryImpl,
    private readonly roomRepository: RoomRepositoryImpl,
  ) {}

  async execute(id: number, staffDto: UpdateStaffDto): Promise<StaffEntity> {
    try {
      const staff = await this.staffRepository.getStaffById(id);
      if (!staff) {
        throw new HttpException(
          `Staff with id ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }

      if (staffDto.department) {
        const department = await this.departmentRepository.getDepartmentById(
          staffDto.department,
        );
        if (!department) {
          throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
        }
      }

      if (staffDto.subdepartment) {
        const subdepartment =
          await this.subdepartmentRepository.getSubDepartmentById(
            staffDto.subdepartment,
          );
        if (!subdepartment) {
          throw new HttpException(
            'SubDepartment not found',
            HttpStatus.NOT_FOUND,
          );
        }
      }

      if (staffDto.rooms) {
        const rooms: RoomEntity[] = await this.roomRepository.findByIds(
          staffDto.rooms,
        );
        if (!rooms) {
          throw new HttpException('Room not found', HttpStatus.NOT_FOUND);
        }
      }

      const password = staffDto.password
        ? await bcrypt.hash(staffDto.password, 10)
        : staff.password;

      const updatedData = {
        ...staffDto,
        password,
        department: staffDto.department ?? staff.department?.id,
        subdepartment: staffDto.subdepartment ?? staff.subdepartment?.id,
        rooms: staffDto.rooms ?? staff.rooms?.map((room) => room.id),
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
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This staff member has been modified by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
