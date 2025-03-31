import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateStaffDto } from '../domain/dto/create-staff.dto';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';

@Injectable()
export class CreateStaffCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl) {}
  async execute(staffDto: CreateStaffDto): Promise<string> {
    const staffEmailExist = await this.staffRepository.getStaffByEmail(
      staffDto.email,
    );

    if (staffEmailExist) {
      throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
    }
    await this.staffRepository.createStaff(staffDto);
    return  'Staff created successfully';
  }
}
