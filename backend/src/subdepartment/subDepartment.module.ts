import { forwardRef, Module } from '@nestjs/common';
import { SubDepartamentController } from './infrastructure/subDepartment.controller';
import { SubDepartmentEntity } from './domian/entities/subdepartament.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubDepartmentRepositoryImpl } from './infrastructure/repositories/subDepartment.repository.impl';
import { CreateSubDepartmentCase } from './application/use-cases/createSubDepartmentCase.usecase';
import { UpdateSubDepartmentCase } from './application/use-cases/updateSubDepartmentCase.usecase';
import { DeleteSubDepartmentCase } from './application/use-cases/deleteSubDepartmentCase.usecase';
import { DepartamentModule } from 'src/departament/departament.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([SubDepartmentEntity]),
    forwardRef(() => DepartamentModule),
  ],
  controllers: [SubDepartamentController],
  providers: [
    SubDepartmentRepositoryImpl,
    CreateSubDepartmentCase,
    UpdateSubDepartmentCase,
    DeleteSubDepartmentCase,
  ],
  exports: [SubDepartmentRepositoryImpl],
})
export class SubDeparmentModule {}
