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
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentRepositoryImpl } from './repositories/appointments.repository.impl';
import { CreateAppointmentCase } from '../application/createAppointmentCase.usecase';
import {
  ApiResponse,
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBearerAuth,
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
  // Get appointment by ID with relations
  @Get('/:id/with-relations')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get Appointment with relations by ID' })
  @ApiParam({ name: 'id', description: 'ID of the Appointment', type: Number })
  @ApiResponse({ status: 200, description: 'Appointment found' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  getAppointmentWithRelationsById(@Param('id') id: number) {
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
  getAppointmentById(@Param('id') id: number) {
    return this.appointmentRepository.getAppointmentById(id);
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
  getAppointmentByUserId(@Param('id') id: number) {
    return this.appointmentRepository.getAppointmentsByUserId(id);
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
    @Param('id') id: number,
    @Body() updateAppointmentDto: UpdateAppointmentDto,
  ) {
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
  deleteAppointmentById(@Param('id') id: number) {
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
