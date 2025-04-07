import { Injectable } from '@nestjs/common';
import { StaffRepository } from 'src/staff/domain/interfaces/staff.repository';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateStaffDto } from 'src/staff/domain/dto/create-staff.dto';
import { UpdateStaffDto } from 'src/staff/domain/dto/update-staff.dto';

@Injectable()
export class StaffRepositoryImpl implements StaffRepository {
  constructor(
    @InjectRepository(StaffEntity)
    private readonly staffRepository: Repository<StaffEntity>,
  ) {}

  //Create Staff
  async createStaff(createStaffDto: CreateStaffDto): Promise<StaffEntity> {
    const staffEntity = this.staffRepository.create({
      ...createStaffDto,
      department: createStaffDto.department ? { id: createStaffDto.department } : undefined,
      subdepartment: createStaffDto.subdepartment ? { id: createStaffDto.subdepartment } : undefined,
      room: createStaffDto.room ? { id: createStaffDto.room } : undefined,
    });
    return this.staffRepository.save(staffEntity);
  }

  getAllStaff(): Promise<StaffEntity[]> {
    return this.staffRepository.find({
      relations: ['department', 'subdepartment', 'room'],
    });
  }

  async getStaffById(id: number): Promise<StaffEntity | null> {
    return this.staffRepository.findOne({
      where: { id },
      relations: ['department', 'subdepartment', 'room'], 
    });
  }
  

  async updateStaff(
    id: number,
    staffUpdateDto: UpdateStaffDto,
  ): Promise<StaffEntity | null> {
    const updateData = {
      ...staffUpdateDto,
      department: staffUpdateDto.department
        ? { id: staffUpdateDto.department }
        : undefined,
      subdepartment: staffUpdateDto.subdepartment
        ? { id: staffUpdateDto.subdepartment }
        : undefined,
        room: staffUpdateDto.room
        ? { id: staffUpdateDto.room }
        : undefined,
    };
    await this.staffRepository.update(id, updateData);
    return this.getStaffById(id);
  }
  async deleteStaffById(id: number): Promise<void> {
    await this.staffRepository.delete(id);
  }

  getStaffByEmail(email: string): Promise<StaffEntity | null> {
    return this.staffRepository.findOne({ where: { email } });
  }
  getStaffByPosition(position: string): Promise<StaffEntity[]> {
    return this.staffRepository.find({ where: { position } });
  }
}
