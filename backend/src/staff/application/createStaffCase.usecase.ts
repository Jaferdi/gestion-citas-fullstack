import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateStaffDto } from '../infrastructure/dto/create-staff.dto';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import * as bcrypt from 'bcrypt';
import { StaffEntity } from '../infrastructure/entities/staff.entity';
import { RoomRepositoryImpl } from 'src/room/infrastructure/repositories/room.repository.impl';
import { RoomEntity } from 'src/room/infrastructure/entities/room.entity';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class CreateStaffCase {
  constructor(
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
    private readonly roomRepository: RoomRepositoryImpl,
  ) {}

  async execute(staffDto: CreateStaffDto): Promise<StaffEntity> {
    try {
      const staffEmailExist = await this.staffRepository.getStaffByEmail(
        staffDto.email,
      );
      const departamentExist = staffDto.department
        ? await this.departmentRepository.getDepartmentById(staffDto.department)
        : null;
      const subdepartamentExist = staffDto.subdepartment
        ? await this.subDepartmentRepository.getSubDepartmentById(
            staffDto.subdepartment,
          )
        : null;
      const rooms: RoomEntity[] = await this.roomRepository.findByIds(
        staffDto.rooms,
      );

      if (!departamentExist) {
        throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
      }

      if (!subdepartamentExist) {
        throw new HttpException(
          'SubDepartment not found',
          HttpStatus.NOT_FOUND,
        );
      }

      if (staffEmailExist) {
        throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
      }
      if (!rooms) {
        throw new HttpException('Room not found', HttpStatus.NOT_FOUND);
      }

      const hashedPassword = await bcrypt.hash(staffDto.password, 10);

      const newStaff = {
        ...staffDto,
        password: hashedPassword,
        department: departamentExist.id,
        subdepartment: subdepartamentExist.id,
        room: rooms.map((room) => room.id),
      };
      return await this.staffRepository.createStaff(newStaff);
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This staff member has been created by another user. Please reload the data and try again.',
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
