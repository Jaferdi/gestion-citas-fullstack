import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt'; // Importa bcrypt
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl'; // Repositorio de staff
import { UpdateStaffDto } from '../domain/dto/update-staff.dto'; // DTO para actualizar staff

@Injectable()
export class UpdateStaffUseCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl) {}

  async execute(id: number, staffDto: UpdateStaffDto): Promise<string> {
    const staff = await this.staffRepository.getStaffById(id);

    if (!staff) {
      throw new HttpException(`Staff with id ${id} not found`, HttpStatus.NOT_FOUND);
    }

    if (staffDto.password) {
      const hashedPassword = await bcrypt.hash(staffDto.password, 10);
      staffDto.password = hashedPassword;
    }

    await this.staffRepository.updateStaff(id, staffDto);

    return 'Staff updated successfully';
  }
}
