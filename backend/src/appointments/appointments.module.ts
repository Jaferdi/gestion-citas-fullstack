import { Module } from '@nestjs/common';
import { AppointmentsController } from './infrastructure/appointments.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentEntity } from './domain/entities/appointment.entity';
import { AppointmentRepositoryImpl } from './infrastructure/repositories/appointments.repository.impl';
import { CreateAppointmentCase } from './application/createAppointmentCase.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
import { SubDeparmentModule } from 'src/subdepartment/subDepartment.module';
import { UsersModule } from 'src/users/users.module';
import { StaffModule } from 'src/staff/staff.module';
import { DeleteAppointmentCase } from './application/deleteAppointmentCase.usecase';
import { UpdateAppointmentUseCase } from './application/updateAppointmentCase.usecase';
import { ProcedureModule } from 'src/procedures/procedures.module';

@Module({
  imports: [TypeOrmModule.forFeature([AppointmentEntity]),DepartamentModule,SubDeparmentModule,UsersModule,StaffModule,ProcedureModule],
  controllers: [AppointmentsController],
  providers: [CreateAppointmentCase, AppointmentRepositoryImpl,DeleteAppointmentCase,UpdateAppointmentUseCase],
  exports:[AppointmentRepositoryImpl]
})
export class AppointmentsModule {}
