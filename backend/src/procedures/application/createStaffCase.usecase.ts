import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateStaffDto } from '../domain/dto/create-procedures.dto';
import { StaffRepositoryImpl } from '../infrastructure/repositories/procedures.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/departament copy/infrastructure/repositories/subDepartment.repository.impl';
import * as bcrypt from 'bcrypt'; // Importa bcrypt
import { StaffEntity } from '../domain/entities/procedures.entity';


@Injectable()
export class CreateStaffCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl, private readonly departmentRepository: DepartamentRepositoryImpl , private readonly subDepartmentRepository : SubDepartmentRepositoryImpl) {}

  async execute(staffDto: CreateStaffDto): Promise<StaffEntity> {
    
    const staffEmailExist = await this.staffRepository.getStaffByEmail(staffDto.email);
    const departamentExist = staffDto.department ? await this.departmentRepository.getDepartmentById(staffDto.department) : null;
    const subdepartamentExist = staffDto.subdepartment ? await this.subDepartmentRepository.getSubDepartmentById(staffDto.subdepartment):null

    if (!departamentExist) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }

    if(!subdepartamentExist){
      throw new HttpException('SubDepartment not found', HttpStatus.NOT_FOUND);
    }

    if (staffEmailExist) {
      throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
    }

    const hashedPassword = await bcrypt.hash(staffDto.password, 10); 

    const newStaff  = {
      ...staffDto,
      password: hashedPassword,
      department: departamentExist.id, 
      subdepartment: subdepartamentExist.id

    };
    return  await this.staffRepository.createStaff(newStaff);
  }
}

