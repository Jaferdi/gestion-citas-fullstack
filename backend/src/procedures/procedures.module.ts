import { forwardRef, Module } from '@nestjs/common';
import { ProcedureController } from './infrastructure/procedures.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProceduresEntity } from './infrastructure/entities/procedures.entity';
import { ProceduresRepositoryImpl } from './infrastructure/repositories/procedures.repository.impl';
import { CreateProcedureCase } from './application/createProceduresCase.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
import { SubDeparmentModule } from 'src/subdepartment/subDepartment.module';
import { UsersModule } from 'src/users/users.module';
import { StaffModule } from 'src/staff/staff.module';
import { DeleteProcedureCase } from './application/deleteProcedureCase.usecase';
import { UpdateProcedureUseCase } from './application/updateProcedureCase.usecase';
import { AppointmentsModule } from 'src/appointments/appointments.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProceduresEntity]),
    forwardRef(() => DepartamentModule),
    forwardRef(() => SubDeparmentModule),
    forwardRef(() => UsersModule),
    forwardRef(() => StaffModule),
    forwardRef(() => AppointmentsModule),
  ],
  controllers: [ProcedureController],
  providers: [
    CreateProcedureCase,
    ProceduresRepositoryImpl,
    DeleteProcedureCase,
    UpdateProcedureUseCase,
  ],
  exports: [ProceduresRepositoryImpl],
})
export class ProcedureModule {}
