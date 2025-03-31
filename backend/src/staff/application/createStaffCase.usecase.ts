import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateStaffDto } from '../domain/dto/create-staff.dto';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';
import * as bcrypt from 'bcrypt'; // Importa bcrypt


@Injectable()
export class CreateStaffCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl) {}

  async execute(staffDto: CreateStaffDto): Promise<string> {
    
    const staffEmailExist = await this.staffRepository.getStaffByEmail(staffDto.email);

    if (staffEmailExist) {
      throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
    }

    const hashedPassword = await bcrypt.hash(staffDto.password, 10); 

    const staffWithHashedPassword = {
      ...staffDto,
      password: hashedPassword,
    };
    
    await this.staffRepository.createStaff(staffWithHashedPassword);

    return 'Staff created successfully';
  }
}

