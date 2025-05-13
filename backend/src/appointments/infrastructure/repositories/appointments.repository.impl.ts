import { Injectable } from '@nestjs/common';
import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';
import { MoreThanOrEqual, Repository, Between, EntityManager } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAppointmentDto } from 'src/appointments/infrastructure/dto/create-appointment.dto';
import { UpdateAppointmentDto } from 'src/appointments/infrastructure/dto/update-appointment.dto';
import { AppointmentRepository } from 'src/appointments/domain/interfaces/appointments.repository';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';
@Injectable()
export class AppointmentRepositoryImpl implements AppointmentRepository {
  constructor(
    @InjectRepository(AppointmentEntity)
    private readonly appointmentRepository: Repository<AppointmentEntity>,
    private readonly entityManager: EntityManager,
  ) {}

  async createAppointment(
    appointment: CreateAppointmentDto,
  ): Promise<AppointmentEntity> {
    const appointmentEntity = this.appointmentRepository.create({
      ...appointment,
      department: { id: appointment.department },
      subdepartment: { id: appointment.subdepartment },
      user: { id: appointment.user },
      procedure: { id: appointment.procedure },
      staff: appointment.staff ? { id: appointment.staff } : undefined,
      room: appointment.room ? { id: appointment.room } : undefined,
    });

    return this.appointmentRepository.save(appointmentEntity);
  }

  getAllAppointments(): Promise<AppointmentEntity[]> {
    return this.appointmentRepository.find();
  }

  async getAllAppointmentsPaginated(
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: AppointmentEntity[];
    total: number;
    page: number;
    lastPage: number;
  }> {
    const [data, total] = await this.appointmentRepository.findAndCount({
      relations: [
        'department',
        'subdepartment',
        'staff',
        'user',
        'procedure',
        'room',
      ],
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

  getAllAppointmentWithAllRelations(): Promise<AppointmentEntity[]> {
    return this.appointmentRepository.find({
      relations: [
        'department',
        'subdepartment',
        'staff',
        'user',
        'procedure',
        'room',
      ],
    });
  }
  getAppointmentById(id: number): Promise<AppointmentEntity | null> {
    return this.appointmentRepository.findOne({ where: { id } });
  }
  getAppointmentByIdWithAllRelations(
    id: number,
  ): Promise<AppointmentEntity | null> {
    return this.appointmentRepository.findOne({
      where: { id },
      relations: [
        'department',
        'subdepartment',
        'staff',
        'user',
        'procedure',
        'room',
      ],
    });
  }
  async updateAppointment(
    id: number,
    appointmentDto: UpdateAppointmentDto,
  ): Promise<AppointmentEntity | null> {
    const appointment = await this.getAppointmentById(id);
    const updatedData = {
      description: appointmentDto.description ?? appointment?.description,
      status: appointmentDto.status ?? appointment?.status,
      date: appointmentDto.date ?? appointment?.date,
      department: appointmentDto.department
        ? { id: appointmentDto.department }
        : appointment?.department,
      subdepartment: appointmentDto.subdepartment
        ? { id: appointmentDto.subdepartment }
        : appointment?.subdepartment,
      user: appointmentDto.user
        ? { id: appointmentDto.user }
        : appointment?.user,
      staff: appointmentDto.staff
        ? { id: appointmentDto.staff }
        : appointment?.staff,
      room: appointmentDto.room
        ? { id: appointmentDto.room }
        : appointment?.room,
    };
    await this.appointmentRepository.update(id, updatedData);
    return this.getAppointmentByIdWithAllRelations(id);
  }
  async deleteAppointmentById(id: number): Promise<void> {
    await this.appointmentRepository.delete(id);
  }
  getAppointmentByCode(code: string): Promise<AppointmentEntity | null> {
    return this.appointmentRepository.findOne({ where: { code } });
  }
  async findOne(options: object): Promise<AppointmentEntity | null> {
    return this.appointmentRepository.findOne(options);
  }

  getAppointmentsByUserId(userId: number): Promise<AppointmentEntity[]> {
    const currentDate = new Date();

    return this.appointmentRepository.find({
      where: {
        user: { id: userId },
        date: MoreThanOrEqual(currentDate),
      },
      relations: [
        'department',
        'subdepartment',
        'staff',
        'user',
        'procedure',
        'room',
      ],
      order: {
        date: 'ASC',
      },
    });
  }
  async getAvailableStaffForTimeSlot(
    date: Date,
    timeSlot: string,
    roomId: number,
  ): Promise<StaffEntity[]> {
    const [hours, minutes] = timeSlot.split(':').map(Number);
    const appointmentDateTime = new Date(date);
    appointmentDateTime.setHours(hours, minutes, 0, 0);

    const slotEnd = new Date(appointmentDateTime);
    slotEnd.setMinutes(slotEnd.getMinutes() + 30);

    const staffInRoom = await this.entityManager
      .createQueryBuilder(StaffEntity, 'staff')
      .innerJoin('staff.rooms', 'room')
      .where('room.id = :roomId', { roomId })
      .getMany();

    if (!staffInRoom.length) {
      return [];
    }

    const staffIdsWithConflict = await this.appointmentRepository
      .createQueryBuilder('appointment')
      .innerJoin('appointment.staff', 'staff')
      .select('staff.id')
      .where('appointment.date BETWEEN :start AND :end', {
        start: appointmentDateTime,
        end: slotEnd,
      })
      .getMany()
      .then((appointments) => appointments.map((a) => a.staff.id));

    return staffInRoom.filter(
      (staff) => !staffIdsWithConflict.includes(staff.id),
    );
  }
async getAvailableTimeSlots(
  date: Date,
  roomId: number,
  staffId?: number
): Promise<{ time: string; available: boolean }[]> {
  const slotDuration = 30;
  const workStart = 8;
  const workEnd = 15;
  const slots: { time: string; available: boolean }[] = [];

  for (let hour = workStart; hour <= workEnd; hour++) {
    for (let minute = 0; minute < 60; minute += slotDuration) {
      if (hour === workEnd && minute > 0) continue;
      slots.push({
        time: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
        available: true,
      });
    }
  }

  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const qb = this.appointmentRepository
    .createQueryBuilder('appointment')
    .innerJoin('appointment.staff', 'staff')
    .innerJoin('appointment.room', 'room')
    .where('appointment.date BETWEEN :start AND :end', { start: startOfDay, end: endOfDay })
    .andWhere('room.id = :roomId', { roomId });

  if (staffId) {
    qb.andWhere('staff.id = :staffId', { staffId });
  }

  const appointments = await qb.getMany();

  let staffInRoom: StaffEntity[] = [];
  if (!staffId) {
    staffInRoom = await this.entityManager
      .createQueryBuilder(StaffEntity, 'staff')
      .innerJoin('staff.rooms', 'room')
      .where('room.id = :roomId', { roomId })
      .getMany();

    if (staffInRoom.length === 0) {
      return slots.map(slot => ({ ...slot, available: false }));
    }
  }

  return slots.map(slot => {
    const [hours, minutes] = slot.time.split(':').map(Number);
    const slotStart = new Date(date);
    slotStart.setHours(hours, minutes, 0, 0);
    const slotEnd = new Date(slotStart);
    slotEnd.setMinutes(slotEnd.getMinutes() + slotDuration);

    if (staffId) {
      const hasConflict = appointments.some(app => {
        const appTime = new Date(app.date);
        return appTime >= slotStart && appTime < slotEnd;
      });
      return { ...slot, available: !hasConflict };
    }

    const availableStaff = staffInRoom.filter(staff => {
      return !appointments.some(app => {
        const appTime = new Date(app.date);
        return app.staff?.id === staff.id && appTime >= slotStart && appTime < slotEnd;
      });
    });

    return { ...slot, available: availableStaff.length > 0 };
  });
}

}
