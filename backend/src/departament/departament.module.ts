import { Module } from '@nestjs/common';
import { DepartamentController } from './infrastructure/departament.controller';
import { DepartmentEntity } from './domian/entities/departament.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports: [TypeOrmModule.forFeature([DepartmentEntity])],
  controllers: [DepartamentController],
  providers: [],
})
export class DepartamentModule {}
