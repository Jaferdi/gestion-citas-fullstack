import { CreateAppointmentDto } from '../dto/create-appointment.dto';
import { UpdateAppointmentDto } from '../dto/update-appointment.dto';
import { AppointmentEntity } from '../entities/appointment.entity';

export interface AppointmentRepository {
  createAppointment(
    appointment: CreateAppointmentDto,
  ): Promise<AppointmentEntity>;
  getAllAppointment(): Promise<AppointmentEntity[]>;
  getAllAppointmentWithAllRelations(): Promise<AppointmentEntity[]>;
  getAppointmentById(id: number): Promise<AppointmentEntity | null>;
  getAppointmentByIdWithAllRelations(
    id: number,
  ): Promise<AppointmentEntity | null>;
  updateAppointment(
    id: number,
    appointment: UpdateAppointmentDto,
  ): Promise<AppointmentEntity | null>;
  deleteAppointmentById(id: number): Promise<void>;
  getAppointmentByCode(code: string): Promise<AppointmentEntity | null>;
  findOne(options: object): Promise<AppointmentEntity | null>;
}
