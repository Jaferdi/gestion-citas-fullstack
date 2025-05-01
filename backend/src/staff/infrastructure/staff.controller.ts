import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
  UseGuards,
  Query,
} from '@nestjs/common';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { StaffRepositoryImpl } from './repositories/staff.repository.impl';
import { CreateStaffCase } from '../application/createStaffCase.usecase';
import { UpdateStaffUseCase } from '../application/updateStaffCase.usecase';
import { DeleteStaffCase } from '../application/deleteStaffCase.usecase';
import { ApiResponse, ApiTags, ApiOperation, ApiParam, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/application/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/application/guards/roles.guard';
import { Roles } from 'src/auth/application/roles.decorator';

@ApiTags('Staff')
@Controller('staff')
export class StaffController {
  constructor(
    private readonly createStaffCase: CreateStaffCase,
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly updateStaffCase: UpdateStaffUseCase,
    private readonly deleteStaffCase: DeleteStaffCase,
  ) {}

  // Create a new staff member
  @Post('/create')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Create a new staff member' }) 
  @ApiResponse({ status: 200, description: 'Staff created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Email exists' })
  create(@Body() createStaffDto: CreateStaffDto) {
    return this.createStaffCase.execute(createStaffDto);
  }

  // Get all staff members
  @Get("/all")
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all staff members' })
  @ApiResponse({ status: 200, description: 'List of all staff' })
  getAllStaff() {
    return this.staffRepository.getAllStaff();
  }

  @Get()
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all staff members' })
  @ApiResponse({ status: 200, description: 'List of all staff' })
  getAllStaffPaginated(@Query('page') page: number, @Query('limit') limit: number) {
    return this.staffRepository.getAllStaffPaginated(page, limit);
  }
  // Get staff member by position
  @Get('/staff/:position')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get staff by position' })
  @ApiParam({
    name: 'position',
    description: 'Position of the staff member',
    type: String,
  })
  @ApiResponse({ status: 200, description: 'Staff by position' })
  getStaffByPosition(@Param('position') position: string) {
    return this.staffRepository.getStaffByPosition(position);
  }

  @Get('/room/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get staff room' })
  @ApiResponse({ status: 200, description: 'Staff room' })
  getRoomWithStaff(@Param('id') id: number) {
    return this.staffRepository.getStaffWithRooms(id);
  }

  // Get staff member by ID
  @Get('/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get staff by ID' })
  @ApiParam({ name: 'id', description: 'ID of the staff member', type: Number })
  @ApiResponse({ status: 200, description: 'Staff found' })
  @ApiResponse({ status: 404, description: 'Staff not found' })
  getStaffById(@Param('id') id: number) {
    return this.staffRepository.getStaffById(id);
  }

  // Update staff member
  @Put('/update/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Update an existing staff member' })
  @ApiParam({
    name: 'id',
    description: 'ID of the staff member to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Staff updated' })
  @ApiResponse({ status: 404, description: 'Staff not found' })
  updateStaff(@Param('id') id: number, @Body() staff: UpdateStaffDto) {
    return this.updateStaffCase.execute(id, staff);
  }

  // Delete staff member
  @Delete('/delete/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Delete a staff member' })
  @ApiParam({
    name: 'id',
    description: 'ID of the staff member to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Staff deleted' })
  @ApiResponse({ status: 404, description: 'Staff not found' })
  deleteStaff(@Param('id') id: number) {
    return this.deleteStaffCase.execute(id);
  }
}
