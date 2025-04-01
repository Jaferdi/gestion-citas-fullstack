import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateStaffDto } from '../domain/dto/create-staff.dto';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import * as bcrypt from 'bcrypt'; // Importa bcrypt
import { StaffEntity } from '../domain/entities/staff.entity';


@Injectable()
export class CreateStaffCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl, private readonly departmentRepository: DepartamentRepositoryImpl) {}

  async execute(staffDto: CreateStaffDto): Promise<StaffEntity> {
    
    const staffEmailExist = await this.staffRepository.getStaffByEmail(staffDto.email);
    const departamentExist = staffDto.department ? await this.departmentRepository.getDepartamentById(staffDto.department) : undefined;
  

    if (!departamentExist) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }

    if (staffEmailExist) {
      throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
    }

    const hashedPassword = await bcrypt.hash(staffDto.password, 10); 

    const newStaff  = {
      ...staffDto,
      password: hashedPassword,
      department: departamentExist.id, 

    };
    return  await this.staffRepository.createStaff(newStaff);
  }
}

