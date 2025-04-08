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
import { CreateDepartamentDto } from 'src/departament/domian/dto/create-departament.dto';
import { CreateDepartmentCase } from 'src/departament/application/use-cases/createDepartmentCase.usecase';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { UpdateDepartamentDto } from '../domian/dto/update-departament.dto';
import { UpdateDepartmentCase } from '../application/use-cases/updateDepartmentCase.usecase';
import { DeleteDepartmentCase } from '../application/use-cases/deleteDepartmentCase.usecase';
import { GetAllDepartmentsUseCase } from '../application/use-cases/getAllDepartmentsCase.usecase';
import { GetDepartmentByIdUseCase } from '../application/use-cases/getDepartmentByIdUseCase.usecase';
import { GetDepartmentByIdWithRelationsUseCase } from '../application/use-cases/getDepartmentByIdWithRelations.usecase';
import { GetAllDepartmentWithRelationsUseCase } from '../application/use-cases/getAllDepartmentsWithRelations.usecase';
import { DepartmentEntity } from '../domian/entities/departament.entity';

@Controller('department')
export class DepartamentController {
  constructor(
    private readonly createDepartmentUseCase: CreateDepartmentCase,
    private readonly departamentRepository: DepartamentRepositoryImpl,
    private readonly updateDepartmentCase: UpdateDepartmentCase,
    private readonly deleteDepartmentCase: DeleteDepartmentCase,
    private readonly getAllDepartmentCase: GetAllDepartmentsUseCase,
    private readonly getDepartmentByIdCase: GetDepartmentByIdUseCase,
    private readonly getDepartmentByIdCaseWithRelations: GetDepartmentByIdWithRelationsUseCase,
    private readonly getAllDepartmentWithRelation: GetAllDepartmentWithRelationsUseCase,
  ) {}
  //Create Department
  @Post('/create')
  @ApiOperation({ summary: 'Create a new department' }) // Operation description
  @ApiResponse({ status: 200, description: 'Department created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Internet several Error' })
  create(@Body() departmentDto: CreateDepartamentDto) {
    return this.createDepartmentUseCase.execute(departmentDto);
  }

  // Get all Department
  @Get()
  @ApiOperation({ summary: 'Get all department ' })
  @ApiResponse({ status: 200, description: 'List of all department' })
  getAllDepartments() {
    return this.getAllDepartmentCase.execute();
  }

    // Get all Department  with relations
    @Get()
    @ApiOperation({ summary: 'Get all department ' })
    @ApiResponse({ status: 200, description: 'List of all department' })
    getAllDepartmentWithRelations():Promise<DepartmentEntity[]>{
      return this.getAllDepartmentWithRelation.execute();
    }

  //Get Department By Id
  @Get('/:id')
  @ApiOperation({ summary: 'Get department by ID' })
  @ApiParam({ name: 'id', description: 'ID of the department', type: Number })
  @ApiResponse({ status: 200, description: 'Department found' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  getDepartmentById(@Param('id') id: number) {
    return this.getDepartmentByIdCase.execute(id);
  }

   //Get Department By Id with relations
   @Get('/:id')
   @ApiOperation({ summary: 'Get department by ID with relations' })
   @ApiParam({ name: 'id', description: 'ID of the department', type: Number })
   @ApiResponse({ status: 200, description: 'Department found' })
   @ApiResponse({ status: 404, description: 'Department not found' })
   getDepartmentByIdWithRelations(@Param('id') id: number) {
     return this.getDepartmentByIdCaseWithRelations.execute(id);
   }
  //Update Department by Id
  @Put('/update/:id')
  @ApiOperation({ summary: 'Update an existing department ' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Department  to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Department updated' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  updateDepartment(
    @Param('id') id: number,
    @Body() updatedepartment: UpdateDepartamentDto,
  ) {
    return this.updateDepartmentCase.execute(id, updatedepartment);
  }
  // Delete Department By Id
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
