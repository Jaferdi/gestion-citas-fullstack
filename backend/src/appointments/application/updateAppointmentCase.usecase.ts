import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { AppointmentRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { ProceduresRepositoryImpl } from 'src/procedures/infrastructure/repositories/procedures.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import { AppointmentEntity } from '../infrastructure/entities/appointment.entity';
import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';
import { UpdateAppointmentDto } from '../infrastructure/dto/update-appointment.dto';
import { RoomRepositoryImpl } from 'src/room/infrastructure/repositories/room.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class UpdateAppointmentUseCase {
  constructor(
    private readonly procedureRepository: ProceduresRepositoryImpl,
    private readonly userRepository: UserRepositoryImpl,
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
    private readonly roomRepository: RoomRepositoryImpl,
    private readonly appointmentRepository: AppointmentRepositoryImpl,
  ) {}

  async execute(
    id: number,
    appointmentDto: UpdateAppointmentDto,
  ): Promise<AppointmentEntity> {
    try {
      const appointment =
        await this.appointmentRepository.getAppointmentById(id);
      if (!appointment) {
        throw new HttpException(
          `appointment with id ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }

      if (appointmentDto.department) {
        const department = await this.departmentRepository.getDepartmentById(
          appointmentDto.department,
        );
        if (!department) {
          throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
        }
      }

      if (appointmentDto.subdepartment) {
        const subdepartment =
          await this.subDepartmentRepository.getSubDepartmentById(
            appointmentDto.subdepartment,
          );
        if (!subdepartment) {
          throw new HttpException(
            'SubDepartment not found',
            HttpStatus.NOT_FOUND,
          );
        }
      }

      if (appointmentDto.user) {
        const user = await this.userRepository.getUserById(appointmentDto.user);
        if (!user) {
          throw new HttpException('User not found', HttpStatus.NOT_FOUND);
        }
      }

      if (appointmentDto.staff) {
        const staff = await this.staffRepository.getStaffById(
          appointmentDto.staff,
        );
        if (!staff) {
          throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
        }
      }
      if (appointmentDto.procedure) {
        const procedure = await this.procedureRepository.getProcedureById(
          appointmentDto.procedure,
        );
        if (!procedure) {
          throw new HttpException('Procedure not found', HttpStatus.NOT_FOUND);
        }
      }

      if (appointmentDto.room) {
        const procedure = await this.roomRepository.getRoomById(
          appointmentDto.room,
        );
        if (!procedure) {
          throw new HttpException('Procedure not found', HttpStatus.NOT_FOUND);
        }
      }
      const updatedData = {
        description: appointmentDto.description ?? appointment.description,
        status: appointmentDto.status ?? appointment.status,
        code: appointment.code,
        date: appointmentDto.date ?? appointment.date,
        department: appointmentDto.department ?? appointment.department?.id,
        subdepartment:
          appointmentDto.subdepartment ?? appointment.subdepartment?.id,
        user: appointmentDto.user ?? appointment.user?.id,
        staff: appointmentDto.staff ?? appointment.staff?.id,
        room: appointmentDto.room ?? appointment.room?.id,
      };

      const updatedappointment =
        await this.appointmentRepository.updateAppointment(id, updatedData);

      if (!updatedappointment) {
        throw new HttpException(
          `Failed to update appointment with id ${id}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return updatedappointment;
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This appointment has been modified by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Appointment not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
