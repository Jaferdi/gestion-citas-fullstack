import { Injectable } from '@nestjs/common';
import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';
import { MoreThanOrEqual, Repository,Between } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAppointmentDto } from 'src/appointments/infrastructure/dto/create-appointment.dto';
import { UpdateAppointmentDto } from 'src/appointments/infrastructure/dto/update-appointment.dto';
import { AppointmentRepository } from 'src/appointments/domain/interfaces/appointments.repository';
@Injectable()
export class AppointmentRepositoryImpl implements AppointmentRepository {
  constructor(
    @InjectRepository(AppointmentEntity)
    private readonly appointmentRepository: Repository<AppointmentEntity>,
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
        date: MoreThanOrEqual(currentDate) 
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
        date: 'ASC' 
      }
    });
  }
  async getAvailableTimeSlots(
  date: Date, 
  staffId?: number, 
): Promise<string[]> {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const whereClause: any = {
    date: Between(startOfDay, endOfDay),
  };
  
  if (staffId) {
    whereClause.staff = { id: staffId };
  }
  
  const existingAppointments = await this.appointmentRepository.find({
    where: whereClause,
    select: ['date'],
  });

  const workingHours = {
    start: 9,
    end: 15,  
  };
  const slotDuration = 30;
  
  const allTimeSlots = Array.from(
    { length: (workingHours.end - workingHours.start) * (60 / slotDuration) },
    (_, index) => {
      const totalMinutes = (workingHours.start * 60) + (index * slotDuration);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    }
  );
  

  const occupiedSlotsSet = new Set(existingAppointments.map(app => {
    const appDate = new Date(app.date);
    return `${appDate.getHours().toString().padStart(2, '0')}:${appDate.getMinutes().toString().padStart(2, '0')}`;
  }));
  
  return allTimeSlots.filter(slot => !occupiedSlotsSet.has(slot));
}
  
}

