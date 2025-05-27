import { Injectable } from '@nestjs/common';
import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';
import {
  MoreThanOrEqual,
  Repository,
  EntityManager,
  IsNull,
  Between,
} from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAppointmentDto } from 'src/appointments/infrastructure/dto/create-appointment.dto';
import { UpdateAppointmentDto } from 'src/appointments/infrastructure/dto/update-appointment.dto';
import { AppointmentRepository } from 'src/appointments/domain/interfaces/appointments.repository';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';
import { StaffWithAvailability } from 'src/appointments/domain/interfaces/staffWithAvailability.repository';
import { NotFoundException } from '@nestjs/common';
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
    console.log('Creating appointment with data:', {
      ...appointment,
      attachmentUrl: appointment.attachmentUrl ? 'Has attachment URL' : undefined,
      attachmentName: appointment.attachmentName,
      additionalAttachments: appointment.additionalAttachments ? 
        `Has ${appointment.additionalAttachments.length} additional attachments` : undefined
    });
    
    const appointmentEntity = this.appointmentRepository.create({
      description: appointment.description,
      date: appointment.date,
      code: appointment.code,
      isCita: appointment.isCita,
      attachmentUrl: appointment.attachmentUrl,
      attachmentName: appointment.attachmentName,
      additionalAttachments: appointment.additionalAttachments,
      department: { id: appointment.department },
      subdepartment: { id: appointment.subdepartment },
      user: { id: appointment.user },
      procedure: { id: appointment.procedure },
      staff: appointment.staff ? { id: appointment.staff } : undefined,
      room: appointment.room ? { id: appointment.room } : undefined,
    });
    
    const savedAppointment = await this.appointmentRepository.save(appointmentEntity);
    console.log('Appointment saved with ID:', savedAppointment.id);
    
    return savedAppointment;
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
  }  async getAppointmentById(id: number): Promise<AppointmentEntity | null> {
    try {
      console.log(`Finding appointment with ID: ${id}`);
      
      const appointment = await this.appointmentRepository.findOne({
        where: { id },
        relations: [
          'user', 
          'procedure', 
          'staff', 
          'department', 
          'subdepartment', 
          'room'
        ],
      });
      
      if (!appointment) {
        console.log(`Appointment with ID ${id} not found`);
        throw new NotFoundException(`Appointment with ID ${id} not found`);
      }
      
      // Log file attachments information for debugging
      if (appointment.attachmentUrl) {
        console.log(`Appointment ${id} has main attachment: ${appointment.attachmentName} (${appointment.attachmentUrl})`);
      }
      
      if (appointment.additionalAttachments && appointment.additionalAttachments.length > 0) {
        console.log(`Appointment ${id} has ${appointment.additionalAttachments.length} additional attachments:`);
        appointment.additionalAttachments.forEach((att, i) => {
          console.log(`  ${i+1}: ${att.name} (${att.url})`);
        });
      }
      
      return appointment;
    } catch (error) {
      console.error(`Error retrieving appointment with ID ${id}:`, error);
      throw error;
    }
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
  async getAppointmentStatusById(id: number): Promise<string | null> {
    const appointment = await this.getAppointmentById(id);
    if (!appointment) {
      return null;
    }
    return appointment.status;
  }
  async changeStatusById(
    id: number,
    status: 'pending' | 'in_progress' | 'completed' | 'declined',
  ): Promise<AppointmentEntity | null> {
    const appointment = await this.getAppointmentById(id);
    if (!appointment) {
      return null;
    }
    appointment.status = status;
    await this.appointmentRepository.save(appointment);
    return appointment;
  }

  async getPendingAppointmentsByStaffId(
    staffId: number,
  ): Promise<AppointmentEntity[]> {
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    const staffAppointments = await this.appointmentRepository.find({
      where: {
        status: 'pending',
        date: MoreThanOrEqual(currentDate),
        staff: { id: staffId },
      },
      relations: [
        'department',
        'subdepartment',
        'staff',
        'user',
        'procedure',
        'room',
        'room.office',
        'room.office.location',
      ],
      order: {
        date: 'ASC',
      },
    });
    const remoteAppointments = await this.appointmentRepository.find({
      where: {
        status: 'pending',
        date: MoreThanOrEqual(currentDate),
        isCita: false,
        staff: IsNull(),
      },
      relations: [
        'department',
        'subdepartment',
        'staff',
        'user',
        'procedure',
        'room',
        'room.office',
        'room.office.location',
      ],
      order: {
        date: 'ASC',
      },
    });
    return [...staffAppointments, ...remoteAppointments].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );
  }
  getAppointmentsByUserId(userId: number): Promise<AppointmentEntity[]> {

    return this.appointmentRepository.find({
      where: {
        user: { id: userId },
      },
      relations: [
        'department',
        'subdepartment',
        'staff',
        'user',
        'procedure',
        'room',
        'room.office',
        'room.office.location',
      ],
      order: {
        date: 'DESC',
      },
    });
  }

  getAppointmentByStaffId(
    staffId: number,
  ): Promise<AppointmentEntity[]> {
    
    return this.appointmentRepository.find({
      where: {
        staff: { id: staffId },
      },
      relations: [
        'department',
        'subdepartment',
        'staff',
        'user',
        'procedure',
        'room',
        'room.office',
        'room.office.location',
      ],
      order: {
        date: 'DESC',
      },
    });
  }
  async getStaffWithAvailabilityByRoom(
    date: Date,
    roomId: number,
  ): Promise<StaffWithAvailability[]> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const staffInRoom = await this.entityManager
      .createQueryBuilder(StaffEntity, 'staff')
      .innerJoin('staff.rooms', 'room')
      .where('room.id = :roomId', { roomId })
      .getMany();

    if (staffInRoom.length === 0) {
      return [];
    }

    const appointments = await this.appointmentRepository
      .createQueryBuilder('appointment')
      .leftJoinAndSelect('appointment.staff', 'staff')
      .where('appointment.date BETWEEN :start AND :end', {
        start: startOfDay,
        end: endOfDay,
      }).andWhere('appointment.status = :status', {
        status: 'pending',
      })
      .andWhere('staff.id IN (:...staffIds)', {
        staffIds: staffInRoom.map((staff) => staff.id),
      })
      .andWhere('appointment.room.id = :roomId', { roomId })
      .getMany();

    return staffInRoom.map((staff) => {
      const slots: { time: string; available: boolean }[] = [];
      for (let hour = 8; hour <= 15; hour++) {
        for (let minute = 0; minute < 60; minute += 30) {
          if (hour === 15 && minute > 0) continue;

          const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
          const slotStartTime = new Date(date);
          slotStartTime.setHours(hour, minute, 0, 0);

          const slotEndTime = new Date(slotStartTime);
          slotEndTime.setMinutes(slotEndTime.getMinutes() + 30);

          const hasConflict = appointments.some((appointment) => {
            const appTime = new Date(appointment.date);
            return (
              appointment.staff.id === staff.id &&
              appTime >= slotStartTime &&
              appTime < slotEndTime
            );
          });

          slots.push({
            time: timeStr,
            available: !hasConflict,
          });
        }
      }

      return {
        ...staff,
        availableSlots: slots,
      };
    });
  }

  async getStaffAvailabilityByIdAndDate(
    staffId: number,
    date: Date,
  ): Promise<StaffWithAvailability | null> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const staff = await this.entityManager.findOne(StaffEntity, {
      where: { id: staffId },
    });

    if (!staff) {
      return null;
    }
    const appointments = await this.appointmentRepository.find({
      where: {
        date: Between(startOfDay, endOfDay),
        staff: { id: staffId },
        status: 'pending',
       
      },
      relations: ['user', 'procedure', 'staff', 'department','subdepartment', 'room','room.office', 'room.office.location'],
    });

    const slots: {
      date: string;
      time: string;
      available: boolean;
      appointment?: AppointmentEntity;
    }[] = [];

    for (let hour = 8; hour <= 15; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        if (hour === 15 && minute > 0) continue;

        const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const slotStartTime = new Date(date);
        slotStartTime.setHours(hour, minute, 0, 0);

        const slotEndTime = new Date(slotStartTime);
        slotEndTime.setMinutes(slotEndTime.getMinutes() + 30);

        const appointment = appointments.find((appointment) => {
          const appTime = new Date(appointment.date);
          return appTime >= slotStartTime && appTime < slotEndTime;
        });

        slots.push({
          date: slotStartTime.toISOString().split('T')[0],
          time: timeStr,
          available: !appointment,
          appointment: appointment || undefined,
        });
      }
    }

    return {
      availableSlots: slots,
    };
  }

  async getAppointmentsStaffAvailabilityByMonth(
    staffId: number,
    year: number,
    month: number,
  ): Promise<{ date: string; hasAppointments: boolean }[]> {
    const jsMonth = month - 1;

    const startDate = new Date(year, jsMonth, 1, 0, 0, 0, 0);
    const endDate = new Date(year, jsMonth + 1, 0, 23, 59, 59, 999);
    const appointments = await this.appointmentRepository.find({
      where: {
        staff: { id: staffId },
        date: Between(startDate, endDate),
        status: 'pending',
      },
    });

    const daysInMonth = new Date(year, jsMonth + 1, 0).getDate();
    const availabilityMap: Record<string, boolean> = {};
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = new Date(year, jsMonth, day).toISOString().slice(0, 10);
      availabilityMap[dateStr] = false;
    }

    appointments.forEach((app) => {
      const dateStr = app.date.toISOString().slice(0, 10);
      availabilityMap[dateStr] = true;
    });

    return Object.entries(availabilityMap).map(([date, hasAppointments]) => ({
      date,
      hasAppointments,
    }));
  }
}
