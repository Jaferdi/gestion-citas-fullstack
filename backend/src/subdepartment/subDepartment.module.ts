import { forwardRef, Module } from '@nestjs/common';
import { SubDepartamentController } from './infrastructure/subDepartment.controller';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubDepartmentRepositoryImpl } from './infrastructure/repositories/subDepartment.repository.impl';
import { CreateSubDepartmentUseCase } from './application/use-cases/createSubDepartmentCase.usecase';
import { UpdateSubDepartmentUseCase } from './application/use-cases/updateSubDepartmentCase.usecase';
import { DeleteSubDepartmentUseCase } from './application/use-cases/deleteSubDepartmentCase.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
import { CodeGenerationService } from 'src/commons/infrastructure/services/code-generation.service';
import { AppointmentsModule } from 'src/appointments/appointments.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([SubDepartmentEntity]),
    forwardRef(() => DepartamentModule),
    forwardRef(() => AppointmentsModule),
  ],
  controllers: [SubDepartamentController],
  providers: [
    SubDepartmentRepositoryImpl,
    CreateSubDepartmentUseCase,
    UpdateSubDepartmentUseCase,
    DeleteSubDepartmentUseCase,
    CodeGenerationService,
  ],
  exports: [SubDepartmentRepositoryImpl],
})
export class SubDeparmentModule {}
