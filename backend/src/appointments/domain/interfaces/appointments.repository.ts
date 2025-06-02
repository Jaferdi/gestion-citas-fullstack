import { CreateAppointmentDto } from '../../infrastructure/dto/create-appointment.dto';
import { UpdateAppointmentDto } from '../../infrastructure/dto/update-appointment.dto';
import { AppointmentEntity } from '../../infrastructure/entities/appointment.entity';
import { StaffWithAvailability } from './staffWithAvailability.repository';

export interface AppointmentRepository {
  createAppointment(
    appointment: CreateAppointmentDto,
  ): Promise<AppointmentEntity>;
  getAllAppointments(): Promise<AppointmentEntity[]>;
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
  getAllAppointmentsPaginated(
    page,
    limit,
  ): Promise<{
    data: AppointmentEntity[];
    total: number;
    page: number;
    lastPage: number;
  }>;
  getAppointmentStatusById(id: number): Promise<string | null>;

  getAppointmentsByUserId(userId: number): Promise<AppointmentEntity[]>;
  getAppointmentByStaffId(
    staffId: number,
  ): Promise<AppointmentEntity[]>;
  getStaffWithAvailabilityByRoom(
    date: Date,
    roomId: number,
  ): Promise<StaffWithAvailability[]>;
  changeStatusById(
    id: number,
    status: 'pending' | 'in_progress' | 'completed' | 'declined',
  ): Promise<AppointmentEntity | null>;

  getPendingAppointmentsByStaffId(
    staffId: number,
  ): Promise<AppointmentEntity[]>;
  getStaffAvailabilityByIdAndDate(
    staffId: number,
    date: Date,
  ): Promise<StaffWithAvailability | null>;
  getAppointmentsStaffAvailabilityByMonth(
    staffId: number,
    year: number,
    month: number,
  ): Promise<{ date: string; hasAppointments: boolean }[]>;
}
