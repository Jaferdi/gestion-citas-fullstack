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
import { CreateSubDepartmentCase } from '../application/use-cases/createSubDepartmentCase.usecase';
import { SubDepartmentRepositoryImpl } from './repositories/subDepartment.repository.impl';
import { ApiOperation, ApiParam, ApiResponse,ApiBearerAuth } from '@nestjs/swagger';
import { CreateSubDepartmentDto } from './dto/create-subdepartment.dto';
import { UpdateSubDepartmentDto } from './dto/update-subdepartment.dto';
import { UpdateSubDepartmentCase } from '../application/use-cases/updateSubDepartmentCase.usecase';
import { DeleteSubDepartmentCase } from '../application/use-cases/deleteSubDepartmentCase.usecase';
import { JwtAuthGuard } from 'src/auth/application/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/application/guards/roles.guard';
import { Roles } from 'src/auth/application/roles.decorator';

@Controller('subDepartment')
export class SubDepartamentController {
  constructor(
    private readonly createSubDepartmentUseCase: CreateSubDepartmentCase,
    private readonly subDepartamentRepository: SubDepartmentRepositoryImpl,
    private readonly updateSubDepartmentCase: UpdateSubDepartmentCase,
    private readonly deleteSubDepartmentCase: DeleteSubDepartmentCase,
  ) {}
  
  //Create Subdepartment
  @Post('/create')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Create a new Subdepartment member' })
  @ApiResponse({ status: 200, description: 'Subdepartment created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Email exists' })
  createSubDepartment(@Body() subdepartmentDto: CreateSubDepartmentDto) {
    return this.createSubDepartmentUseCase.execute(subdepartmentDto);
  }

  // Get all Subdepartment members paginated
  @Get()
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all department members' })
  @ApiResponse({ status: 200, description: 'List of all department' })
  @ApiResponse({ status: 404, description: 'No department found' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  getAllSubDepartmentPaginated(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10
  ) {
    return this.subDepartamentRepository.getAllSubDepartmentPaginated(page, limit);
  }

  @Get('/all')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all department members' })
  @ApiResponse({ status: 200, description: 'List of all department' })
  @ApiResponse({ status: 404, description: 'No department found' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  getAllSubDepartment(
  ) {
    return this.subDepartamentRepository.getAllSubDepartment();
  }


  //Get Subdepartment By Id
  @Get('/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get Subdepartment by ID' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Subdepartment',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Subdepartment found' })
  @ApiResponse({ status: 404, description: 'Subdepartment not found' })
  getSubDepartmentById(@Param('id') id: number) {
    return this.subDepartamentRepository.getSubDepartmentById(id);
  }

  @Put('/update/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Update an existing Subdepartment ' })
  @ApiParam({
    name: 'id',
    description: 'ID of the Subdepartment  to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Subdepartment updated' })
  @ApiResponse({ status: 404, description: 'Subdepartment not found' })
  updateSubDepartment(
    @Param('id') id: number,
    @Body() updatesubdepartment: UpdateSubDepartmentDto,
  ) {
    return this.updateSubDepartmentCase.execute(id, updatesubdepartment);
  }

  @Delete('/delete/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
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
