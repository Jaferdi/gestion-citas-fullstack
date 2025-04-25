import { forwardRef, Module } from '@nestjs/common';
import { SubDepartamentController } from './infrastructure/subDepartment.controller';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubDepartmentRepositoryImpl } from './infrastructure/repositories/subDepartment.repository.impl';
import { CreateSubDepartmentCase } from './application/use-cases/createSubDepartmentCase.usecase';
import { UpdateSubDepartmentCase } from './application/use-cases/updateSubDepartmentCase.usecase';
import { DeleteSubDepartmentCase } from './application/use-cases/deleteSubDepartmentCase.usecase';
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
    CreateSubDepartmentCase,
    UpdateSubDepartmentCase,
    DeleteSubDepartmentCase,
    CodeGenerationService,
  ],
  exports: [SubDepartmentRepositoryImpl],
})
export class SubDeparmentModule {}
