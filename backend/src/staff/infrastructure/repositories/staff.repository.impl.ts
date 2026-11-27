import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { StaffRepository } from 'src/staff/domain/interfaces/staff.repository';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateStaffDto } from 'src/staff/infrastructure/dto/create-staff.dto';
import { UpdateStaffDto } from 'src/staff/infrastructure/dto/update-staff.dto';
import { RoomRepositoryImpl } from 'src/room/infrastructure/repositories/room.repository.impl';
import * as bcrypt from 'bcrypt';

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
      role: createStaffDto.role as 'staff' | 'admin',
    });

    return this.staffRepository.save(staffEntity);
  }

  async getAllStaffPaginated(
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: StaffEntity[];
    total: number;
    page: number;
    lastPage: number;
  }> {
    const [data, total] = await this.staffRepository.findAndCount({
      relations: ['department', 'subdepartment', 'rooms'],
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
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
    try {
      await this.staffRepository.delete(id);
    } catch (error) {
      console.error('Error en deleteStaffById:', error);
      throw new HttpException(
        'Error interno al eliminar el personal',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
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

  async createDefaultStaffIfNotExists(): Promise<void> {
    const defaultEmail = 'admin@plataforma.com';

    const exists = await this.staffRepository.findOne({
      where: { email: defaultEmail },
    });

    if (exists) {
    }

    const hashedPassword = await bcrypt.hash(process.env.DEFAULT_ADMIN_PASSWORD ?? 'changeme', 10);
    const defaultStaff = this.staffRepository.create({
      name: 'Admin',
      email: defaultEmail,
      password: hashedPassword,
      position: 'Administrador',
      role: 'admin',
      phoneNumber: '+34600000000',
      status: 'active',
      startTime: '09:00:00',
      endTime: '17:00:00',
      workDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    });

    await this.staffRepository.save(defaultStaff);
  }
}
