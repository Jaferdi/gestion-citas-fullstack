import { Module } from '@nestjs/common';
import { StaffController } from './infrastructure/staff.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaffEntity } from './domain/entities/staff.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StaffEntity])],
  controllers: [StaffController],
  providers: [],
})
export class StaffModule {}
