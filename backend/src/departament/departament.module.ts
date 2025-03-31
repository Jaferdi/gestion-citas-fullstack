import { forwardRef, Module } from '@nestjs/common';
import { DepartamentController } from './infrastructure/departament.controller';
import { DepartmentEntity } from './domian/entities/departament.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DepartamentRepositoryImpl } from './infrastructure/repositories/departament.repository.impl';
import { CreateDepartmentUseCase } from './application/use-cases/createDepartamentUseCase.usecase';
import { StaffModule } from 'src/staff/staff.module';
@Module({
  imports: [TypeOrmModule.forFeature([DepartmentEntity]),forwardRef(() => StaffModule)],
  controllers: [DepartamentController],
  providers: [DepartamentRepositoryImpl,CreateDepartmentUseCase],
  exports:[DepartamentRepositoryImpl]
})
export class DepartamentModule {}
