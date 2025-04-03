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
// import { DeleteProcedureCase } from '../application/deleteProcedureCase.usecase';
// import { UpdateProcedureUseCase } from '../application/updateProcedureCase.usecase';
import { UpdateAppointmentDto } from '../domain/dto/update-appointment.dto';

@ApiTags('Appointments')
@Controller('appointment')
export class AppointmentsController {
  constructor(
    private readonly createAppointmentCase: CreateAppointmentCase,
    private readonly appointmentRepository: AppointmentRepositoryImpl,
    // private readonly deleteProcedureCase: DeleteProcedureCase,
    // private readonly updateProcedureCase:  UpdateProcedureUseCase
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

  // // Get all procedures with all relations
  // @Get('/with-relations')
  // @ApiOperation({ summary: 'Get all procedures with all related data' })
  // @ApiResponse({ status: 200, description: 'List of all procedures with relations' })
  // @ApiResponse({ status: 500, description: 'Internal server error' })
  // getAllProceduresWithAllRelations() {
  //   return this.procedureRepository.getAllProceduresWithAllRelations();
  // }

  // // Get procedure by ID
  // @Get('/:id')
  // @ApiOperation({ summary: 'Get procedure by ID' })
  // @ApiParam({ name: 'id', description: 'ID of the procedure', type: Number })
  // @ApiResponse({ status: 200, description: 'Procedure found' })
  // @ApiResponse({ status: 404, description: 'Procedure not found' })
  // getProcedureById(@Param('id') id: number) {
  //   return this.procedureRepository.getProcedureById(id);
  // }
  // // Update procedure
  // @Patch('/update/:id')
  // @ApiOperation({ summary: 'Update a procedure' })
  // @ApiParam({ name: 'id', description: 'ID of the procedure to update', type: Number })
  // @ApiResponse({ status: 200, description: 'Procedure updated' })
  // @ApiResponse({ status: 404, description: 'Procedure not found' })
  // @ApiResponse({ status: 400, description: 'Invalid input' })
  // updateProcedure(
  //   @Param('id') id: number,
  //   @Body() updateProcedureDto: UpdateProcedureDto,
  // ) {
  //   return this.updateProcedureCase.execute(id, updateProcedureDto);
  // }
 
  // // Delete procedure
  // @Delete('/delete/:id')
  // @ApiOperation({ summary: 'Delete a procedure' })
  // @ApiParam({
  //   name: 'id',
  //   description: 'ID of the procedure to delete',
  //   type: Number,
  // })
  // @ApiResponse({ status: 200, description: 'Procedure deleted' })
  // @ApiResponse({ status: 404, description: 'Procedure not found' })
  // deleteProcedureById(@Param('id') id: number) {
  //   return this.deleteProcedureCase.execute(id);
  // }
}
