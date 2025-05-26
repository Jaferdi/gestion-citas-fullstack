import { forwardRef, Module } from '@nestjs/common';
import { StaffController } from './infrastructure/staff.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaffEntity } from './infrastructure/entities/staff.entity';
import { StaffRepositoryImpl } from './infrastructure/repositories/staff.repository.impl';
import { CreateStaffCase } from './application/createStaffCase.usecase';
import { UpdateStaffUseCase } from './application/updateStaffCase.usecase';
import { DeleteStaffCase } from './application/deleteStaffCase.usecase';
import { DepartmentModule } from 'src/departament/department.module';
import { SubDeparmentModule } from 'src/subdepartment/subDepartment.module';
import { RoomModule } from 'src/room/room.module';
import { DefaultDataService } from './application/services/default-data.service';
import { CreateDefaultStaffCase } from './application/create-default-staff.usecase';

@Module({
  imports: [
    TypeOrmModule.forFeature([StaffEntity]),
    forwardRef(() => DepartmentModule),
    SubDeparmentModule,
    RoomModule,
  ],
  controllers: [StaffController],
  providers: [
    CreateStaffCase,
    StaffRepositoryImpl,
    UpdateStaffUseCase,
    DeleteStaffCase,
    CreateDefaultStaffCase,
    DefaultDataService,
  ],
  exports: [StaffRepositoryImpl],
})
export class StaffModule {}
