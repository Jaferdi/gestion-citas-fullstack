import { forwardRef, Module } from '@nestjs/common';
import { SubDepartamentController } from './infrastructure/subDepartment.controller';
import { SubDepartmentEntity } from './domian/entities/subdepartament.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubDepartmentRepositoryImpl } from './infrastructure/repositories/subDepartment.repository.impl';
import { CreateSubDepartmentCase } from './application/use-cases/createSubDepartmentCase.usecase';
import { UpdateDepartmentCase } from './application/use-cases/updateDepartmentCase.usecase';
import { DeleteDepartmentCase } from './application/use-cases/deleteDepartmentCase.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
@Module({
  imports: [TypeOrmModule.forFeature([SubDepartmentEntity]),DepartamentModule],
  controllers: [SubDepartamentController],
  providers: [SubDepartmentRepositoryImpl,CreateSubDepartmentCase,UpdateDepartmentCase,DeleteDepartmentCase],
  exports:[SubDepartmentRepositoryImpl]
})
export class SubDeparmentModule {}
