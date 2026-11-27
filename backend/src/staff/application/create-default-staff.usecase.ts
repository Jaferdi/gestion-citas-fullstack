import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CreateDefaultStaffCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl) {}

  async execute(): Promise<void> {
    const defaultEmail = 'admin@example.com';
    const existing = await this.staffRepository.getStaffByEmail(defaultEmail);

    if (existing) {
      throw new HttpException(
        'The staff admin already exist',
        HttpStatus.BAD_REQUEST,
      );
    }
    const hashedPassword = await bcrypt.hash(process.env.DEFAULT_ADMIN_PASSWORD ?? 'changeme', 10);

    await this.staffRepository.createStaff({
      name: 'Admin',
      email: defaultEmail,
      password: hashedPassword,
      position: 'Admin',
      role: 'admin',
      phoneNumber: '+34600000000',
      photo: '',
      rooms: [],
    });
  }
}
