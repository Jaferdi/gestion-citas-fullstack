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
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';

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
  create(@Body() departmentDto: CreateDepartamentDto) {
    return this.createDepartmentUseCase.execute(departmentDto);
  }

   // Get all staff members
   @Get()
   @ApiOperation({ summary: 'Get all department members' })
   @ApiResponse({ status: 200, description: 'List of all department' })
   getAllStaff() {
     return this.departamentRepository.getAllDepartament();
   }


   @Get('/:id')
     @ApiOperation({ summary: 'Get department by ID' })
     @ApiParam({ name: 'id', description: 'ID of the department', type: Number })
     @ApiResponse({ status: 200, description: 'Department found' })
     @ApiResponse({ status: 404, description: 'Department not found' })
     getStaffById(@Param('id') id: number) {
       return this.departamentRepository.getDepartamentById(id);
     }

}
