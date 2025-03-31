import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { CreateDepartamentDto } from 'src/departament/domian/dto/create-departament.dto';
import { CreateDepartmentUseCase } from 'src/departament/application/use-cases/createDepartamentUseCase.usecase';
import { DepartmentEntity } from 'src/departament/domian/entities/departament.entity';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { NotFoundException } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('department')
export class DepartamentController {
  constructor(
    private readonly createDepartmentUseCase: CreateDepartmentUseCase,
    private readonly departamentRepository: DepartamentRepositoryImpl,
  ) {}

  @Post('/create')
  @ApiOperation({ summary: 'Create a new staff member' }) // Operation description
  @ApiResponse({ status: 200, description: 'Staff created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Email exists' })
  create(@Body() department: CreateDepartamentDto) {
    return this.createDepartmentUseCase.execute(department);
  }
}
