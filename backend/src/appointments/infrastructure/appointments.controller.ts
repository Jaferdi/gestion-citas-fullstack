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
  BadRequestException,
} from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentRepositoryImpl } from './repositories/appointments.repository.impl';
import { CreateAppointmentCase } from '../application/createAppointmentCase.usecase';
import {
  ApiResponse,
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { DeleteAppointmentCase } from '../application/deleteAppointmentCase.usecase';
import { UpdateAppointmentUseCase } from '../application/updateAppointmentCase.usecase';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { GetAppointmentByCodeUseCase } from '../application/getAppointmentByCode.usecase';
import { Roles } from 'src/auth/application/roles.decorator';
import { UnifiedAuthGuard } from 'src/auth/application/guards/unified-auth.guard';

@ApiTags('Appointments')
@Controller('appointments')
export class AppointmentsController {
  constructor(
    private readonly createAppointmentCase: CreateAppointmentCase,
    private readonly appointmentRepository: AppointmentRepositoryImpl,
    private readonly deleteAppointmentCase: DeleteAppointmentCase,
    private readonly updateAppointmentCase: UpdateAppointmentUseCase,
    private readonly getAppointmentByCodeCase: GetAppointmentByCodeUseCase,
  ) {}

  // Create a new appointment
  @Post('/create')
  @Roles('admin', 'ciudadano')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Create a new Appointment' })
  @ApiResponse({ status: 200, description: 'Appointment created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Appointment already exists' })
  create(@Body() createAppointmentDto: CreateAppointmentDto) {
    return this.createAppointmentCase.execute(createAppointmentDto);
  }

  // Get all appointments
  @Get()
  @ApiOperation({ summary: 'Get all appointments' })
  @ApiResponse({ status: 200, description: 'List of all appointments' })
  getAllAppointments() {
    return this.appointmentRepository.getAllAppointments();
  }

  @Get('/paginated')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get all appointments paginated' })
  @ApiResponse({
    status: 200,
    description: 'List of all appointments paginated',
  })
  getAllSubDepartment(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.appointmentRepository.getAllAppointmentsPaginated(page, limit);
  }

  //Get all appointments with relations
  @Get('/with-relations')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get all appointments with relations' })
  @ApiResponse({ status: 200, description: 'List of all appointments' })
  getAllAppointmentsWithRelations() {
    return this.appointmentRepository.getAllAppointmentWithAllRelations();
  }

  // Move specific routes before parameterized routes
  @Get('/available-slots')
  @Roles('admin', 'staff', 'ciudadano')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiQuery({
    name: 'date',
    description: 'Date for the available slots (YYYY-MM-DD)',
    type: String,
    required: true,
  })
  @ApiQuery({
    name: 'staffId',
    description: 'ID of staff member (optional)',
    type: Number,
    required: false,
  })
  @ApiOperation({ summary: 'Get available time slots' })
  @ApiResponse({
    status: 200,
    description: 'List of available time slots',
  })
  @ApiResponse({ status: 404, description: 'No available slots found' })
  @ApiResponse({ status: 400, description: 'Invalid date format' })
  async getAvailableSlots(
    @Query('date') dateStr: string,
    @Query('staffId') staffIdStr?: string,
  ): Promise<string[]> {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) {
        throw new BadRequestException('Invalid date format');
      }

      let staffId: number | undefined;

      if (staffIdStr !== undefined && staffIdStr.trim() !== '') {
        const parsed = parseInt(staffIdStr, 10);
        if (isNaN(parsed)) {
          throw new BadRequestException('Invalid staffId');
        }
        staffId = parsed;
      }

      return this.appointmentRepository.getAvailableTimeSlots(date, staffId);
    } catch (error) {
      throw new BadRequestException(
        `Error getting available slots: ${error.message}`,
      );
    }
  }
  
  //Get appointment By User ID
  @Get('/user/:id')
  @Roles('admin', 'staff', 'ciudadano')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get appointment by User ID' })
  @ApiParam({
    name: 'id',
    description: 'ID of the user',
    type: Number,
  })
  getAppointmentByUserId(@Param('id') idParam: string) {
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      throw new BadRequestException('Invalid user ID format');
    }
    return this.appointmentRepository.getAppointmentsByUserId(id);
  }

  // Get appointment by ID with relations 
  @Get('/:id/with-relations')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get Appointment with relations by ID' })
  @ApiParam({ name: 'id', description: 'ID of the Appointment', type: Number })
  @ApiResponse({ status: 200, description: 'Appointment found' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  getAppointmentWithRelationsById(@Param('id') idParam: string) {
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      throw new BadRequestException('Invalid appointment ID format');
    }
    return this.appointmentRepository.getAppointmentByIdWithAllRelations(id);
  }

  // Get appointment by ID 
  @Get('/:id')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get Appointment by ID' })
  @ApiParam({ name: 'id', description: 'ID of the Appointment', type: Number })
  @ApiResponse({ status: 200, description: 'Appointment found' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  getAppointmentById(@Param('id') idParam: string) {
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      throw new BadRequestException('Invalid appointment ID format');
    }
    return this.appointmentRepository.getAppointmentById(id);
  }
  
  // Update appointment by Id
  @Put('/update/:id')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Update a appointment' })
  @ApiParam({
    name: 'id',
    description: 'ID of the appointment to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Procedure updated' })
  @ApiResponse({ status: 404, description: 'Procedure not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  updateAppointment(
    @Param('id') idParam: string,
    @Body() updateAppointmentDto: UpdateAppointmentDto,
  ) {
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      throw new BadRequestException('Invalid appointment ID format');
    }
    return this.updateAppointmentCase.execute(id, updateAppointmentDto);
  }

  //Delete appointment
  @Delete('/delete/:id')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Delete a appointment' })
  @ApiParam({
    name: 'id',
    description: 'ID of the appointment to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Appointment deleted' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  deleteAppointmentById(@Param('id') idParam: string) {
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      throw new BadRequestException('Invalid appointment ID format');
    }
    return this.deleteAppointmentCase.execute(id);
  }

  //Get appointment By Code
  @Delete('/code/:code')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get appointment by Code' })
  @ApiParam({
    name: 'code',
    description: 'Code of the appointment',
    type: String,
  })
  @ApiResponse({ status: 200, description: 'Appointment found' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  getAppointmentByCode(@Param('code') code: string) {
    return this.getAppointmentByCodeCase.execute(code);
  }
}
