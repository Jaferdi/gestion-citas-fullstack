import { Module } from '@nestjs/common';
import { StaffController } from './infrastructure/staff.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaffEntity } from './domain/entities/staff.entity';
import { StaffRepositoryImpl } from './infrastructure/repositories/staff.repository.impl';
import { CreateStaffCase } from './application/createStaffCase.usecase';

@Module({
  imports: [TypeOrmModule.forFeature([StaffEntity])],
  controllers: [StaffController],
  providers: [CreateStaffCase, StaffRepositoryImpl],
  exports:[StaffRepositoryImpl]
})
export class StaffModule {}
