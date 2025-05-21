import { forwardRef, Module } from '@nestjs/common';
import { AppointmentsController } from './infrastructure/appointments.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentEntity } from './infrastructure/entities/appointment.entity';
import { AppointmentRepositoryImpl } from './infrastructure/repositories/appointments.repository.impl';
import { CreateAppointmentCase } from './application/createAppointmentCase.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
import { SubDeparmentModule } from 'src/subdepartment/subDepartment.module';
import { UsersModule } from 'src/users/users.module';
import { StaffModule } from 'src/staff/staff.module';
import { DeleteAppointmentCase } from './application/deleteAppointmentCase.usecase';
import { UpdateAppointmentUseCase } from './application/updateAppointmentCase.usecase';
import { ProcedureModule } from 'src/procedures/procedures.module';
import { CodeGenerationService } from 'src/commons/infrastructure/services/code-generation.service';
import { RoomModule } from 'src/room/room.module';
import { GetAppointmentByCodeUseCase } from './application/getAppointmentByCode.usecase';
import { GetAvailableStaffUseCase } from './application/getAvailableStaffForTimeSlot';
import { NotificationsModule } from 'src/notifications/notifications.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([AppointmentEntity]),
    forwardRef(() => DepartamentModule),
    forwardRef(() => SubDeparmentModule),
    forwardRef(() => UsersModule),
    forwardRef(() => StaffModule),
    forwardRef(() => ProcedureModule),
    RoomModule,
    NotificationsModule,
  ],
  controllers: [AppointmentsController],
  providers: [
    CreateAppointmentCase,
    AppointmentRepositoryImpl,
    DeleteAppointmentCase,
    UpdateAppointmentUseCase,
    CodeGenerationService,
    GetAppointmentByCodeUseCase,
    GetAvailableStaffUseCase,
  ],
  exports: [AppointmentRepositoryImpl],
})
export class AppointmentsModule {}
