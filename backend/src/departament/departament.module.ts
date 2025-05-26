import { forwardRef, Module } from '@nestjs/common';
import { DepartamentController } from './infrastructure/departament.controller';
import { DepartmentEntity } from './infrastructure/entities/departament.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepartamentRepositoryImpl } from './infrastructure/repositories/departament.repository.impl';
import { CreateDepartmentUseCase } from './application/use-cases/createDepartmentCase.usecase';
import { StaffModule } from 'src/staff/staff.module';
import { UpdateDepartmentUseCase } from './application/use-cases/updateDepartmentCase.usecase';
import { DeleteDepartmentUseCase } from './application/use-cases/deleteDepartmentCase.usecase';
import { CodeGenerationService } from 'src/commons/infrastructure/services/code-generation.service';
import { AppointmentsModule } from 'src/appointments/appointments.module';
import { GetAllDepartmentWithRelationsUseCase } from './application/use-cases/getAllDepartmentsWithRelations.usecase';
import { GetDepartmentByIdWithRelationsUseCase } from './application/use-cases/getDepartmentByIdWithRelations.usecase';
import { GetDepartmentByIdUseCase } from './application/use-cases/getDepartmentByIdUseCase.usecase';
import { SubDeparmentModule } from 'src/subdepartment/subDepartment.module';
import { OfficeModule } from 'src/offices/office.module';
import { LocationModule } from 'src/location/location.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([DepartmentEntity]),
    forwardRef(() => StaffModule),
    forwardRef(() => SubDeparmentModule),
    forwardRef(() => OfficeModule),
    forwardRef(() => LocationModule),
    AppointmentsModule,
  ],
  controllers: [DepartamentController],
  providers: [
    DepartamentRepositoryImpl,
    CreateDepartmentUseCase,
    UpdateDepartmentUseCase,
    DeleteDepartmentUseCase,
    CodeGenerationService,
    GetAllDepartmentWithRelationsUseCase,
    GetDepartmentByIdWithRelationsUseCase,
    GetDepartmentByIdUseCase,
  ],
  exports: [DepartamentRepositoryImpl, CodeGenerationService],
})
export class DepartamentModule {}
