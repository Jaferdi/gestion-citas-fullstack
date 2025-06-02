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
  ParseIntPipe,
  HttpException,
  HttpStatus,
  NotFoundException,
  ValidationPipe,
  UsePipes,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  HttpCode,
} from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AppointmentRepositoryImpl } from './repositories/appointments.repository.impl';
import { CreateAppointmentUseCase } from '../application/createAppointmentCase.usecase';
import {
  ApiResponse,
  ApiTags,
  ApiOperation,
  ApiParam,
  ApiBearerAuth,
  ApiQuery,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { DeleteAppointmentCase } from '../application/deleteAppointmentCase.usecase';
import { UpdateAppointmentUseCase } from '../application/updateAppointmentCase.usecase';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { GetAppointmentByCodeUseCase } from '../application/getAppointmentByCode.usecase';
import { Roles } from 'src/auth/application/roles.decorator';
import { UnifiedAuthGuard } from 'src/auth/application/guards/unified-auth.guard';
import { GetAvailableStaffUseCase } from '../application/getAvailableStaffForTimeSlot';
import { NotificationsService } from 'src/notifications/application/notifications.service';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CreateAppointmentWithFilesDto } from './dto/create-appointmentWithFilesDto';
import { UpdateAppointmentWithFilesDto } from './dto/update-appointmentWithFilesDto';
import { MinioService } from 'src/commons/infrastructure/services/minio.service';
@ApiTags('Appointments')
@Controller('appointments')
export class AppointmentsController {
  constructor(
    private readonly createAppointmentCase: CreateAppointmentUseCase,
    private readonly appointmentRepository: AppointmentRepositoryImpl,
    private readonly deleteAppointmentCase: DeleteAppointmentCase,
    private readonly updateAppointmentCase: UpdateAppointmentUseCase,
    private readonly getAppointmentByCodeCase: GetAppointmentByCodeUseCase,
    private readonly getAvailableStaffUseCase: GetAvailableStaffUseCase,
    private readonly notificationsService: NotificationsService,
    private readonly minioService: MinioService,
  ) {}
  // Create a new appointment
  @Post('/create')
  @Roles('admin', 'ciudadano')
  @UsePipes(new ValidationPipe({ transform: true }))
  @UseInterceptors(FilesInterceptor('files', 10))
  @ApiConsumes('multipart/form-data')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Create a new Appointment' })
  @ApiBody({ type: CreateAppointmentWithFilesDto })
  @ApiResponse({ status: 200, description: 'Appointment created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Appointment already exists' })
  async create(
    @Body() createAppointmentDto: CreateAppointmentDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ) {
    try {
      const newAppointment = await this.createAppointmentCase.execute(
        createAppointmentDto,
        files,
      );
      const appointmentWithRelations =
        await this.appointmentRepository.getAppointmentById(newAppointment.id);

      if (!appointmentWithRelations) {
        throw new NotFoundException('Appointment not found after creation');
      }

      this.notificationsService.notifyAppointmentCreated(
        appointmentWithRelations,
      );

      return appointmentWithRelations;
    } catch (error) {
      console.error('Error creating appointment:', error);
      throw error;
    }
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

  @Get('available-staff')
  @Roles('admin', 'staff', 'ciudadano')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({
    summary: 'Get available staff for a specific time slot and room',
  })
  @ApiQuery({ name: 'date', type: String, example: '2025-05-20' })
  @ApiQuery({ name: 'roomId', type: Number })
  @ApiResponse({
    status: 200,
    description: 'Returns the list of available staff members',
  })
  async getAvailableStaff(
    @Query('date') dateStr: string,
    @Query('roomId') roomId: number,
  ) {
    try {
      const date = new Date(dateStr);
      const staffWithAvailability =
        await this.appointmentRepository.getStaffWithAvailabilityByRoom(
          date,
          roomId,
        );

      return {
        success: true,
        data: staffWithAvailability,
        message: 'Staff availability retrieved successfully',
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Error retrieving staff availability',
        error.status || HttpStatus.INTERNAL_SERVER_ERROR,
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
  //Get appointment By Staff ID
  @Get('/staff/:id')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Get appointment by Staff ID' })
  @ApiParam({
    name: 'id',
    description: 'ID of the staff',
    type: Number,
  })
  getAppointmentByStaffId(@Param('id') idParam: string) {
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      throw new BadRequestException('Invalid staff ID format');
    }
    return this.appointmentRepository.getAppointmentByStaffId(id);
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

  //Get Staff Avaibilty By Month
  @Get('/staff/:id/availability/month')
  @Roles('staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({
    summary: 'Get staff availability by ID and month',
  })
  @ApiResponse({
    status: 200,
    description: 'Staff availability retrieved successfully',
  })
  @ApiParam({
    name: 'id',
    description: 'ID of the staff member',
    type: Number,
  })
  @ApiQuery({
    name: 'year',
    description: 'Year for which to check availability',
    type: Number,
  })
  @ApiQuery({
    name: 'month',
    description: 'Month for which to check availability',
    type: Number,
  })
  @ApiResponse({ status: 404, description: 'No availability found' })
  async getStaffAvailabilityByIdAndMonth(
    @Param('id') id: number,
    @Query('year') year: number,
    @Query('month') month: number,
  ) {
    const staffAvailability =
      await this.appointmentRepository.getAppointmentsStaffAvailabilityByMonth(
        id,
        year,
        month,
      );
    return {
      success: true,
      data: staffAvailability,
    };
  }

  //Change appointment status
  @Patch('/status/:id')
  @Roles('admin', 'staff', 'ciudadano')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Change appointment status' })
  @ApiParam({
    name: 'id',
    description: 'ID of the appointment',
    type: Number,
  })
  @ApiParam({
    name: 'status',
    description: 'Status of the appointment',
    enum: ['pending', 'in_progress', 'completed', 'declined'],
    type: String,
  })
  @ApiResponse({ status: 200, description: 'Appointment status changed' })
  @ApiResponse({ status: 404, description: 'Appointment not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Internal server error' })
  async changeAppointmentStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: string,
  ) {
    const appointment = await this.appointmentRepository.getAppointmentById(id);
    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }
    const previousStatus = appointment.status;

    appointment.status = status as
      | 'pending'
      | 'in_progress'
      | 'completed'
      | 'declined';

    await this.appointmentRepository.changeStatusById(
      appointment.id,
      appointment.status,
    );

    if (appointment.status === 'declined') {
      await this.notificationsService.notifyAppointmentDeclined(appointment);
    } else {
      await this.notificationsService.notifyAppointmentStatusChanged(
        appointment,
        previousStatus,
      );
    }

    return appointment;
  }

  //Get staff pending appointments by ID
  @Get('/staff/:id/pending')
  @Roles('admin', 'staff')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({
    summary: 'Get all pending appointments for a specific staff member',
  })
  @ApiResponse({
    status: 200,
    description:
      'List of all pending appointments for the specified staff member',
  })
  @ApiParam({
    name: 'id',
    description: 'ID of the staff member',
    type: Number,
  })
  @ApiResponse({ status: 404, description: 'No appointments found' })
  getAllAppointmentsByStatusPending(@Param('id') id: number) {
    return this.appointmentRepository.getPendingAppointmentsByStaffId(id);
  }
  //Get staff availability by ID and date
  @Get('/staff/:id/availability')
  @Roles('admin', 'staff', 'ciudadano')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({
    summary: 'Get staff availability by ID and date',
  })
  @ApiResponse({
    status: 200,
    description: 'Staff availability retrieved successfully',
  })
  @ApiParam({
    name: 'id',
    description: 'ID of the staff member',
    type: Number,
  })
  @ApiQuery({
    name: 'date',
    description: 'Date for which to check availability',
    type: String,
  })
  @ApiResponse({ status: 404, description: 'No availability found' })
  async getStaffAvailabilityByIdAndDate(
    @Param('id') id: number,
    @Query('date') dateStr: string,
  ) {
    const date = new Date(dateStr);
    const staffAvailability =
      await this.appointmentRepository.getStaffAvailabilityByIdAndDate(
        id,
        date,
      );
    return {
      success: true,
      data: staffAvailability,
    };
  }

  // Update appointment by Id
  @Put('/update/:id')
  @Roles('admin', 'ciudadano')
  @UsePipes(new ValidationPipe({ transform: true }))
  @UseInterceptors(FilesInterceptor('files', 10))
  @ApiConsumes('multipart/form-data')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Update an existing Appointment' })
  @ApiBody({ type: UpdateAppointmentWithFilesDto })
  @ApiResponse({ status: 200, description: 'Appointment updated' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Appointment already exists' })
  async updateAppointment(
    @Param('id') idParam: string,
    @Body() updateAppointmentDto: UpdateAppointmentDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ) {
    const id = parseInt(idParam, 10);
    if (isNaN(id)) {
      throw new BadRequestException('Invalid appointment ID format');
    }
    return this.updateAppointmentCase.execute(id, updateAppointmentDto, files);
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

  @Delete(':id/attachments/:filename')
  @Roles('admin', 'ciudadano')
  @ApiBearerAuth()
  @UseGuards(UnifiedAuthGuard)
  @ApiOperation({ summary: 'Delete an appointment attachment' })
  @ApiResponse({ status: 200, description: 'Attachment deleted successfully' })
  @ApiResponse({ status: 404, description: 'Appointment or attachment not found' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  @HttpCode(HttpStatus.OK)
  async deleteAppointmentAttachment(
    @Param('id') appointmentId: string,
    @Param('filename') filename: string,
  ) {
    try {
      const appointment = await this.appointmentRepository.getAppointmentById(parseInt(appointmentId));
      
      if (!appointment) {
        throw new HttpException('Appointment not found', HttpStatus.NOT_FOUND);
      }
      const updatedAppointment = await this.appointmentRepository.removeAttachment(
        appointmentId,
        filename,
      );
      
      const prefix = `appointments/${appointment.user.dni}/${appointment.code}/`;
      const files = await this.minioService.listFiles(prefix);

      const matchingFiles = files.filter(file => file.includes(filename));
      
      if (matchingFiles.length === 0) {
        console.warn(`No files found matching ${filename} in MinIO`);
      } else {
        for (const file of matchingFiles) {
          await this.minioService.deleteFile(file);
        }
      }
      
      return {
        success: true,
        message: `Attachment ${filename} deleted successfully`,
        data: updatedAppointment,
      };
    } catch (error) {
      console.error(`Error deleting attachment: ${error.message}`, error.stack);
      throw new HttpException(
        `Failed to delete attachment: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
