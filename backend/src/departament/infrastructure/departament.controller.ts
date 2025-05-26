import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  Put,
  UseGuards,
  Query,
} from '@nestjs/common';
import { CreateDepartmentDto } from 'src/departament/infrastructure/dto/create-department.dto';
import { CreateDepartmentUseCase } from 'src/departament/application/use-cases/createDepartmentCase.usecase';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
} from '@nestjs/swagger';
import { UpdateDepartmentDto } from './dto/update-department.dto';
import { UpdateDepartmentUseCase } from '../application/use-cases/updateDepartmentCase.usecase';
import { DeleteDepartmentUseCase } from '../application/use-cases/deleteDepartmentCase.usecase';
import { GetDepartmentByIdUseCase } from '../application/use-cases/getDepartmentByIdUseCase.usecase';
import { GetDepartmentByIdWithRelationsUseCase } from '../application/use-cases/getDepartmentByIdWithRelations.usecase';
import { GetAllDepartmentWithRelationsUseCase } from '../application/use-cases/getAllDepartmentsWithRelations.usecase';
import { DepartmentEntity } from './entities/departament.entity';
import { UnifiedAuthGuard } from 'src/auth/application/guards/unified-auth.guard';
import { Roles } from 'src/auth/application/roles.decorator';

@Controller('department')
export class DepartamentController {
  constructor(
    private readonly createDepartmentUseCase: CreateDepartmentUseCase,
    private readonly departamentRepository: DepartamentRepositoryImpl,
    private readonly updateDepartmentCase: UpdateDepartmentUseCase,
    private readonly deleteDepartmentCase: DeleteDepartmentUseCase,
    private readonly getDepartmentByIdCase: GetDepartmentByIdUseCase,
    private readonly getDepartmentByIdCaseWithRelations: GetDepartmentByIdWithRelationsUseCase,
    private readonly getAllDepartmentWithRelation: GetAllDepartmentWithRelationsUseCase,
  ) {}

  @Post('/create')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Create a new department' })
  @ApiResponse({ status: 200, description: 'Department created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Internet several Error' })
  create(@Body() departmentDto: CreateDepartmentDto) {
    return this.createDepartmentUseCase.execute(departmentDto);
  }

  @Get()
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get all department ' })
  @ApiResponse({ status: 200, description: 'List of all department' })
  getAllSubDepartment(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.departamentRepository.getAllDepartmentPaginated(page, limit);
  }

  @Get('/all')
  @Roles('admin', 'staff', 'ciudadano')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get all department ' })
  @ApiResponse({ status: 200, description: 'List of all department' })
  getAllDepartment() {
    return this.departamentRepository.getAllDepartments();
  }

  @Get('all/relations')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get all department with relations' })
  @ApiResponse({
    status: 200,
    description: 'List of all department with relations',
  })
  getAllDepartmentWithRelations(): Promise<DepartmentEntity[]> {
    return this.getAllDepartmentWithRelation.execute();
  }

  @Get('/:id')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get department by ID' })
  @ApiParam({ name: 'id', description: 'ID of the department', type: Number })
  @ApiResponse({ status: 200, description: 'Department found' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  getDepartmentById(@Param('id') id: number) {
    return this.getDepartmentByIdCase.execute(id);
  }

  @Get('/:id')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get department by ID with relations' })
  @ApiParam({ name: 'id', description: 'ID of the department', type: Number })
  @ApiResponse({ status: 200, description: 'Department found' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  getDepartmentByIdWithRelations(@Param('id') id: number) {
    return this.getDepartmentByIdCaseWithRelations.execute(id);
  }
  @Get('locations/:id')
  @Roles('admin', 'staff', 'ciudadano')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get department by ID with relations' })
  @ApiParam({ name: 'id', description: 'ID of the department', type: Number })
  @ApiResponse({ status: 200, description: 'Department found' })
  @ApiResponse({ status: 404, description: 'Department not found' })
  getofficesByDepartmentId(@Param('id') id: number) {
    return this.departamentRepository.getLocationsByDepartmentId(id);
  }
  @Put('/update/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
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
    @Body() updatedepartment: UpdateDepartmentDto,
  ) {
    return this.updateDepartmentCase.execute(id, updatedepartment);
  }

  @Delete('/delete/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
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
