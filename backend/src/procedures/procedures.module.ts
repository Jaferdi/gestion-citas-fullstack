import { forwardRef, Module } from '@nestjs/common';
import { ProcedureController } from './infrastructure/procedures.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProceduresEntity } from './infrastructure/entities/procedures.entity';
import { ProceduresRepositoryImpl } from './infrastructure/repositories/procedures.repository.impl';
import { CreateProcedureUseCase } from './application/use-cases/createProcedure.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
import { SubDeparmentModule } from 'src/subdepartment/subDepartment.module';
import { UsersModule } from 'src/users/users.module';
import { StaffModule } from 'src/staff/staff.module';
import { DeleteProcedureUseCase } from './application/use-cases/deleteProcedure.usecase';
import { UpdateProcedureUseCase } from './application/use-cases/updateProcedure.usecase';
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
    CreateProcedureUseCase,
    ProceduresRepositoryImpl,
    DeleteProcedureUseCase,
    UpdateProcedureUseCase,
  ],
  exports: [ProceduresRepositoryImpl],
})
export class ProcedureModule {}
