import { Module } from '@nestjs/common';
import { StaffController } from './infrastructure/staff.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaffEntity } from './domain/entities/procedures.entity';
import { StaffRepositoryImpl } from './infrastructure/repositories/procedures.repository.impl';
import { CreateStaffCase } from './application/createStaffCase.usecase';
import { UpdateStaffUseCase } from './application/updateStaffCase.usecase';
import { DeleteStaffCase } from './application/deleteStaffCase.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
import { SubDeparmentModule } from 'src/departament copy/subDepartment.module';

@Module({
  imports: [TypeOrmModule.forFeature([StaffEntity]),DepartamentModule,SubDeparmentModule],
  controllers: [StaffController],
  providers: [CreateStaffCase, StaffRepositoryImpl,UpdateStaffUseCase,DeleteStaffCase],
  exports:[StaffRepositoryImpl]
})
export class StaffModule {}
