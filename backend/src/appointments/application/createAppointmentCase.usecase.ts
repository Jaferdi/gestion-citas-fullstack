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
      }      if (files && files.length > 0) {
        try {
          const mainFile = files[0];
          const fileExt = mainFile.originalname.split('.').pop();
          const fileName = `appointment-main-${Date.now()}.${fileExt}`;
          
          const mainFileUrl = await this.minioService.uploadFile(
            fileName,
            mainFile.buffer,
            mainFile.mimetype
          );
          
          console.log(`Main file uploaded: ${mainFile.originalname}, URL: ${mainFileUrl}`);
          appointmentDto.attachmentUrl = mainFileUrl;
          appointmentDto.attachmentName = mainFile.originalname;
          
          if (files.length > 1) {
            const additionalFiles = files.slice(1);
            const additionalAttachments = await Promise.all(
              additionalFiles.map(async (file, index) => {
                const fileExt = file.originalname.split('.').pop();
                const fileName = `appointment-additional-${Date.now()}-${index}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
                
                const fileUrl = await this.minioService.uploadFile(
                  fileName,
                  file.buffer,
                  file.mimetype
                );
                
                console.log(`Additional file uploaded: ${file.originalname}, URL: ${fileUrl}`);
                
                return {
                  name: file.originalname,
                  url: fileUrl
                };
              })
            );
            
            appointmentDto.additionalAttachments = additionalAttachments;
            console.log(`Total additional attachments: ${additionalAttachments.length}`);
          }
        } catch (error) {
          console.error('Error processing files:', error);
          throw new HttpException(
            `Error processing uploaded files: ${error.message}`,
            HttpStatus.INTERNAL_SERVER_ERROR
          );
        }
      }

      const code =
        await this.codeGenerationService.generateUniqueCode('appointment');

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
