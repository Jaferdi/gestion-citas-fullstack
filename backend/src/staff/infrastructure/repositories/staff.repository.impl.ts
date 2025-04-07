import { Injectable } from '@nestjs/common';
import { StaffRepository } from 'src/staff/domain/interfaces/staff.repository';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateStaffDto } from 'src/staff/domain/dto/create-staff.dto';
import { UpdateStaffDto } from 'src/staff/domain/dto/update-staff.dto';
import { RoomRepositoryImpl } from 'src/room/infrastructure/repositories/room.repository.impl';

@Injectable()
export class StaffRepositoryImpl implements StaffRepository {
  constructor(
    @InjectRepository(StaffEntity)
    private readonly staffRepository: Repository<StaffEntity>,
    private readonly roomRepository: RoomRepositoryImpl,
  ) {}

  //Create Staff
  async createStaff(createStaffDto: CreateStaffDto): Promise<StaffEntity> {
    const rooms = createStaffDto.rooms
      ? await this.roomRepository.findByIds(createStaffDto.rooms)
      : [];

    const staffEntity = this.staffRepository.create({
      ...createStaffDto,
      department: createStaffDto.department
        ? { id: createStaffDto.department }
        : undefined,
      subdepartment: createStaffDto.subdepartment
        ? { id: createStaffDto.subdepartment }
        : undefined,
      rooms: rooms,
    });

    return this.staffRepository.save(staffEntity);
  }

  getAllStaff(): Promise<StaffEntity[]> {
    return this.staffRepository.find({
      relations: ['department', 'subdepartment', 'rooms'],
    });
  }

  async getStaffById(id: number): Promise<StaffEntity | null> {
    return this.staffRepository.findOne({
      where: { id },
      relations: ['department', 'subdepartment', 'rooms'],
    });
  }

  async updateStaff(
    id: number,
    staffUpdateDto: UpdateStaffDto,
  ): Promise<StaffEntity | null> {
    const staff = await this.staffRepository.findOne({
      where: { id },
      relations: ['department', 'subdepartment', 'rooms'],
    });
    if (!staff) return null;
    const rooms = staffUpdateDto.rooms
      ? await this.roomRepository.findByIds(staffUpdateDto.rooms)
      : staff.rooms;

    Object.assign(staff, {
      ...staffUpdateDto,
      department: staffUpdateDto.department
        ? { id: staffUpdateDto.department }
        : staff.department,
      subdepartment: staffUpdateDto.subdepartment
        ? { id: staffUpdateDto.subdepartment }
        : staff.subdepartment,
      rooms: rooms,
    });
    return await this.staffRepository.save(staff);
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
  getStaffWithRooms(id: number): Promise<StaffEntity | null> {
    return this.staffRepository.findOne({
      where: { id },
      relations: ['rooms'],
    });
  }
}
