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
import { UpdateSubDepartmentDto } from '../domian/dto/update-subdepartment.dto';
import { UpdateSubDepartmentCase } from '../application/use-cases/updateSubDepartmentCase.usecase';
import { DeleteSubDepartmentCase } from '../application/use-cases/deleteSubDepartmentCase.usecase';

@Controller('subDepartment')
export class SubDepartamentController {
  constructor(
    private readonly createSubDepartmentUseCase: CreateSubDepartmentCase,
    private readonly subDepartamentRepository: SubDepartmentRepositoryImpl,
    private readonly updateSubDepartmentCase: UpdateSubDepartmentCase,
    private readonly deleteSubDepartmentCase: DeleteSubDepartmentCase,
  ) {}
  //Create Staff
  @Post('/create')
  @ApiOperation({ summary: 'Create a new staff member' })
  @ApiResponse({ status: 200, description: 'Staff created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Email exists' })
  createSubDepartment(@Body() subdepartmentDto: CreateSubDepartmentDto) {
    return this.createSubDepartmentUseCase.execute(subdepartmentDto);
  }

  // Get all staff members
  @Get()
  @ApiOperation({ summary: 'Get all department members' })
  @ApiResponse({ status: 200, description: 'List of all department' })
  getAllSubDepartment() {
    return this.subDepartamentRepository.getAllSubDepartment();
  }

  //Get staff By Id
  @Get('/:id')
  @ApiOperation({ summary: 'Get Subdepartment by ID' })
  @ApiParam({ name: 'id', description: 'ID of the Subdepartment', type: Number })
  @ApiResponse({ status: 200, description: 'Subdepartment found' })
  @ApiResponse({ status: 404, description: 'Subdepartment not found' })
  getSubDepartmentById(@Param('id') id: number) {
    return this.subDepartamentRepository.getSubDepartmentById(id);
  }

  @Put('/update/:id')
  @ApiOperation({ summary: 'Update an existing Subdepartment ' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Subdepartment  to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Subdepartment updated' })
  @ApiResponse({ status: 404, description: 'Subdepartment not found' })
  updateSubDepartment(@Param('id') id: number, @Body() updatedepartment: UpdateSubDepartmentDto) {
    return this.updateSubDepartmentCase.execute(id, updatedepartment);
  }

  @Delete('/delete/:id')
  @ApiOperation({ summary: 'Delete a Subdepartment' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Subdepartment to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Subdepartment deleted' })
  @ApiResponse({ status: 404, description: 'Subdepartment not found' })
  deleteSubDepartment(@Param('id') id: number) {
    return this.deleteSubDepartmentCase.execute(id);
  }
}
