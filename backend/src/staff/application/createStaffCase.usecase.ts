import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateStaffDto } from '../domain/dto/create-staff.dto';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import * as bcrypt from 'bcrypt'; 
import { StaffEntity } from '../domain/entities/staff.entity';
import { RoomRepositoryImpl } from 'src/room/infrastructure/repositories/room.repository.impl';


@Injectable()
export class CreateStaffCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl, private readonly departmentRepository: DepartamentRepositoryImpl , private readonly subDepartmentRepository : SubDepartmentRepositoryImpl , private readonly roomRepository: RoomRepositoryImpl) {}

  async execute(staffDto: CreateStaffDto): Promise<StaffEntity> {
    
    const staffEmailExist = await this.staffRepository.getStaffByEmail(staffDto.email);
    const departamentExist = staffDto.department ? await this.departmentRepository.getDepartmentById(staffDto.department) : null;
    const subdepartamentExist = staffDto.subdepartment ? await this.subDepartmentRepository.getSubDepartmentById(staffDto.subdepartment):null
    const roomExist = staffDto.room ? await this.roomRepository.getRoomById(staffDto.room) : null;

    if (!departamentExist) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }

    if(!subdepartamentExist){
      throw new HttpException('SubDepartment not found', HttpStatus.NOT_FOUND);
    }

    if (staffEmailExist) {
      throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
    }
    if (!roomExist) {
      throw new HttpException('Room not found', HttpStatus.NOT_FOUND);
    }

    const hashedPassword = await bcrypt.hash(staffDto.password, 10); 

    const newStaff  = {
      ...staffDto,
      password: hashedPassword,
      department: departamentExist.id, 
      subdepartment: subdepartamentExist.id,
      room: roomExist.id
    };
    return  await this.staffRepository.createStaff(newStaff);
  }
}

