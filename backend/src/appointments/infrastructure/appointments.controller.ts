import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { CreateAppointmentDto } from '../domain/dto/create-appointment.dto';
import { AppointmentRepositoryImpl } from './repositories/appointments.repository.impl';
import { CreateAppointmentCase } from '../application/createAppointmentCase.usecase';
import { ApiResponse, ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { DeleteAppointmentCase } from '../application/deleteAppointmentCase.usecase';
import { UpdateAppointmentUseCase } from '../application/updateAppointmentCase.usecase';
import { UpdateAppointmentDto } from '../domain/dto/update-appointment.dto';

@ApiTags('Appointments')
@Controller('appointment')
export class AppointmentsController {
  constructor(
    private readonly createAppointmentCase: CreateAppointmentCase,
    private readonly appointmentRepository: AppointmentRepositoryImpl,
    private readonly deleteAppointmentCase: DeleteAppointmentCase,
    private readonly updateAppointmentCase: UpdateAppointmentUseCase,
  ) {}

  // Create a new appointment
  @Post('/create')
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
    return this.appointmentRepository.getAllAppointment();
  }

  //Get all appointments with relations
  @Get('/with-relations')
  @ApiOperation({ summary: 'Get all appointments with relations' })
  @ApiResponse({ status: 200, description: 'List of all appointments' })
  getAllAppointmentsWithRelations() {
    return this.appointmentRepository.getAllAppointmentWithAllRelations();
  }

  // Get appointment by ID
  @Get('/:id')
  @ApiOperation({ summary: 'Get Appointment by ID' })
  @ApiParam({ name: 'id', description: 'ID of the Appointment', type: Number })
  @ApiResponse({ status: 200, description: 'Appointment found' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  getAppointmentById(@Param('id') id: number) {
    return this.appointmentRepository.getAppointmentById(id);
  }

  @Put('/update/:id')
  @ApiOperation({ summary: 'Update a procedure' })
  @ApiParam({
    name: 'id',
    description: 'ID of the procedure to update',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Procedure updated' })
  @ApiResponse({ status: 404, description: 'Procedure not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  updateProcedure(
    @Param('id') id: number,
    @Body() updateAppointmentDto: UpdateAppointmentDto,
  ) {
    return this.updateAppointmentCase.execute(id, updateAppointmentDto);
  }

  //Delete appointment
  @Delete('/delete/:id')
  @ApiOperation({ summary: 'Delete a procedure' })
  @ApiParam({
    name: 'id',
    description: 'ID of the procedure to delete',
    type: Number,
  })
  @ApiResponse({ status: 200, description: 'Procedure deleted' })
  @ApiResponse({ status: 404, description: 'Procedure not found' })
  deleteProcedureById(@Param('id') id: number) {
    return this.deleteAppointmentCase.execute(id);
  }
}
