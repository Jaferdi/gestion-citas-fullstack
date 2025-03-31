import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateStaffDto } from '../domain/dto/create-staff.dto';
import { StaffEntity } from '../domain/entities/staff.entity';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';

@Injectable()
export class CreateStaffCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl) {}
  async execute(staffDto: CreateStaffDto): Promise<StaffEntity> {
    const staffEmailExist = await this.staffRepository.getStaffByEmail(
      staffDto.email,
    );

    if (staffEmailExist) {
      throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
    }

    return await this.staffRepository.createStaff(staffDto);
  }
}
