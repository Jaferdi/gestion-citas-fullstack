import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateAppointmentDto } from '../infrastructure/dto/create-appointment.dto';
import { AppointmentRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';
import { DepartmentRepositoryImpl } from 'src/department/infrastructure/repositories/department.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import { AppointmentEntity } from '../infrastructure/entities/appointment.entity';
import { ProceduresRepositoryImpl } from 'src/procedures/infrastructure/repositories/procedures.repository.impl';
import { CodeGenerationService } from 'src/commons/infrastructure/services/code-generation.service';
import { RoomRepositoryImpl } from 'src/room/infrastructure/repositories/room.repository.impl';
import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';
import { MinioService } from 'src/commons/infrastructure/services/minio.service';

@Injectable()
export class CreateAppointmentUseCase {
  constructor(
    private readonly procedureRepository: ProceduresRepositoryImpl,
    private readonly userRepository: UserRepositoryImpl,
    private readonly departmentRepository: DepartmentRepositoryImpl,
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
    private readonly appointmentRepository: AppointmentRepositoryImpl,
    private readonly roomRepositoryImpl: RoomRepositoryImpl,
    private readonly codeGenerationService: CodeGenerationService,
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly minioService: MinioService,
  ) {}

  async execute(
    appointmentDto: CreateAppointmentDto,
    files?: Express.Multer.File[],
  ): Promise<AppointmentEntity> {
    const code =
      await this.codeGenerationService.generateUniqueCode('appointment');
    try {
      const department = await this.departmentRepository.getDepartmentById(
        appointmentDto.department,
      );
      if (!department) {
        throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
      }

      const user = await this.userRepository.getUserById(appointmentDto.user);
      if (!user) {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }

      const subdepartment =
        await this.subDepartmentRepository.getSubDepartmentById(
          appointmentDto.subdepartment,
        );
      if (!subdepartment) {
        throw new HttpException('Subdeparment not found', HttpStatus.NOT_FOUND);
      }

      const procedure = await this.procedureRepository.getProcedureById(
        appointmentDto.procedure,
      );
      if (!procedure) {
        throw new HttpException('Procedure not found', HttpStatus.NOT_FOUND);
      }

      if (subdepartment.department?.id !== department.id) {
        throw new HttpException(
          'Subdepartment does not belong to the specified department',
          HttpStatus.BAD_REQUEST,
        );
      }

      if (appointmentDto.staff) {
        const staff = await this.staffRepository.getStaffById(
          appointmentDto.staff,
        );
        if (!staff) {
          throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
        }
      }
      if (appointmentDto.room) {
        const room = await this.roomRepositoryImpl.getRoomById(
          appointmentDto.room,
        );
        if (!room) {
          throw new HttpException('Room not found', HttpStatus.NOT_FOUND);
        }
      }

      if (appointmentDto.isCita && !appointmentDto.staff) {
        throw new HttpException(
          'Staff is required for in-person appointments',
          HttpStatus.BAD_REQUEST,
        );
      }

      if (files && files.length > 0) {
        try {
          const getFileExtension = (originalName: string): string => {
            const parts = originalName.split('.');
            return parts.length > 1 ? `.${parts[parts.length - 1]}` : '';
          };
          const newAdditionalAttachments = await Promise.all(
            files.map(async (file, index) => {
              const date = new Date();
              const timestamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}_${String(date.getHours()).padStart(2, '0')}${String(date.getMinutes()).padStart(2, '0')}${String(date.getSeconds()).padStart(2, '0')}`;
              const extension = getFileExtension(file.originalname);
              const fileName = `appointments/${user.dni}/${code}/${timestamp}_${index}${extension}`;
              const fileUrl = await this.minioService.uploadFile(
                fileName,
                file.buffer,
                file.mimetype,
              );
              return {
                name: file.originalname,
                url: fileUrl,
              };
            }),
          );

          if (!appointmentDto.attachmentUrl && files.length > 0) {
            const mainAttachment = newAdditionalAttachments[0];
            appointmentDto.attachmentUrl = mainAttachment.url;
            appointmentDto.attachmentName = mainAttachment.name;

            if (newAdditionalAttachments.length > 1) {
              appointmentDto.additionalAttachments =
                newAdditionalAttachments.slice(1);
            }
          } else {
            appointmentDto.additionalAttachments = [
              ...(appointmentDto.additionalAttachments || []),
              ...newAdditionalAttachments,
            ];
          }
        } catch (error) {
          console.error('Error processing files:', error);
          throw new HttpException(
            `Error processing uploaded files: ${error.message}`,
            HttpStatus.INTERNAL_SERVER_ERROR,
          );
        }
      }

      const appointment = await this.appointmentRepository.createAppointment({
        ...appointmentDto,
        code,
        department: department.id,
        user: user?.id,
        subdepartment: subdepartment.id,
        procedure: procedure.id,
      });

      if (!appointment) {
        throw new HttpException(
          'Cannot create appointment',
          HttpStatus.BAD_REQUEST,
        );
      }
      return appointment;
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This appointment has been created by another user. Please reload the data and try again.',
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
