import { forwardRef, Module } from '@nestjs/common';
import { StaffController } from './infrastructure/staff.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaffEntity } from './domain/entities/location.entity';
import { StaffRepositoryImpl } from './infrastructure/repositories/location.repository.impl';
import { CreateStaffCase } from './application/createLocationCase.usecase';
import { UpdateStaffUseCase } from './application/updateLocationCase.usecase';
import { DeleteStaffCase } from './application/deleteLocationCase.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
import { SubDeparmentModule } from 'src/subdepartment/subDepartment.module';

@Module({
  imports: [TypeOrmModule.forFeature([StaffEntity]), forwardRef(() => DepartamentModule),SubDeparmentModule],
  controllers: [StaffController],
  providers: [CreateStaffCase, StaffRepositoryImpl,UpdateStaffUseCase,DeleteStaffCase],
  exports:[StaffRepositoryImpl]
})
export class StaffModule {}
