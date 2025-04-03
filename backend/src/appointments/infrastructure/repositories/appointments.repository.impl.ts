import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { AppointmentEntity } from 'src/appointments/domain/entities/appointment.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAppointmentDto } from 'src/appointments/domain/dto/create-appointment.dto';
import { UpdateAppointmentDto } from 'src/appointments/domain/dto/update-appointment.dto';
import { AppointmentRepository } from 'src/appointments/domain/interfaces/appointments.repository';
@Injectable()
export class AppointmentRepositoryImpl implements AppointmentRepository  {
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
      staff: { id: appointment.staff },
      procedure: { id: appointment.procedure },
    });

    return this.appointmentRepository.save(appointmentEntity);
  }

  async getAllAppointment(): Promise<AppointmentEntity[]> {
    return this.appointmentRepository.find();
  }
  getAllAppointmentWithAllRelations(): Promise<AppointmentEntity[]> {
    return this.appointmentRepository.find({
      relations: ['department', 'subdepartment', 'staff', 'user', 'procedure'],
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
      relations: ['department', 'subdepartment', 'staff', 'user', 'procedure'],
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
    };
    await this.appointmentRepository.update(id, updatedData);
    return this.getAppointmentByIdWithAllRelations(id);
  }
  async deleteAppointmentById(id: number): Promise<void> {
    await this.appointmentRepository.delete(id);
  }
  async getAppointmentByCode(code: string): Promise<AppointmentEntity | null> {
    return this.appointmentRepository.findOne({ where: { code } });
  }

  generateRandomCode(length = 5): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';

    for (let i = 0; i < length; i++) {
      code += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return code;
  }
  async generateUniqueCode(repository: Repository<any>): Promise<string> {
    let code: string;
    while (true) {
      code = this.generateRandomCode();
      const exists = await this.getAppointmentByCode(code);
      if (!exists) break;
    }
    return code;
  }

  async findOne(options: object): Promise<AppointmentEntity | null> {
    return this.appointmentRepository.findOne(options);
  }
}
