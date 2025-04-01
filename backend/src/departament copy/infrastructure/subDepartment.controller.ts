import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  Put,
} from '@nestjs/common';
import { CreateSubDepartmentCase } from '../application/use-cases/createSubDepartmentCase.usecase';
import { SubDepartmentRepositoryImpl } from './repositories/subDepartment.repository.impl';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CreateSubDepartmentDto } from 'src/departament copy/domian/dto/create-subdepartment.dto';
import { UpdateDepartamentDto } from 'src/departament/domian/dto/update-departament.dto';
import { UpdateDepartmentCase } from '../application/use-cases/updateDepartmentCase.usecase';
import { DeleteDepartmentCase } from '../application/use-cases/deleteDepartmentCase.usecase';

@Controller('subDepartment')
export class SubDepartamentController {
  constructor(
    private readonly createSubDepartmentUseCase: CreateSubDepartmentCase,
    private readonly subDepartamentRepository: SubDepartmentRepositoryImpl,
    private readonly updateDepartmentCase: UpdateDepartmentCase,
    private readonly deleteDepartmentCase: DeleteDepartmentCase,
  ) {}
  //Create Staff
  @Post('/create')
  @ApiOperation({ summary: 'Create a new staff member' })
  @ApiResponse({ status: 200, description: 'Staff created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Email exists' })
  create(@Body() subdepartmentDto: CreateSubDepartmentDto) {
    return this.createSubDepartmentUseCase.execute(subdepartmentDto);
  }

  // Get all staff members
  @Get()
  @ApiOperation({ summary: 'Get all department members' })
  @ApiResponse({ status: 200, description: 'List of all department' })
  getAllStaff() {
    return this.subDepartamentRepository.getAllSubDepartment();
  }

  //Get staff By Id
  @Get('/:id')
  @ApiOperation({ summary: 'Get department by ID' })
  @ApiParam({ name: 'id', description: 'ID of the department', type: Number })
  @ApiResponse({ status: 200, description: 'Department found' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  getStaffById(@Param('id') id: number) {
    return this.subDepartamentRepository.getSubDepartmentById(id);
  }

  @Put('/update/:id')
  @ApiOperation({ summary: 'Update an existing department ' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Department  to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Department updated' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  updateDepartment(@Param('id') id: number, @Body() updatedepartment: UpdateDepartamentDto) {
    return this.updateDepartmentCase.execute(id, updatedepartment);
  }

  @Delete('/delete/:id')
  @ApiOperation({ summary: 'Delete a Department' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Department to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Department deleted' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  deleteDepartment(@Param('id') id: number) {
    return this.deleteDepartmentCase.execute(id);
  }
}
