import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  Query,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { RoomEntity } from './entities/room.entity';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { RoomRepositoryImpl } from './repositories/room.repository.impl';
import { CreateRoomUseCase } from '../application/createRoomCase.usecase';
import { UpdateRoomUseCase } from '../application/updateRoomCase.usecase';
import { DeleteRoomUseCase } from '../application/deleteRoomCase.usecase';
import { JwtAuthGuard } from 'src/auth/application/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/application/guards/roles.guard';
import { Roles } from 'src/auth/application/roles.decorator';

@ApiTags('Rooms')
@Controller('rooms')
export class RoomController {
  constructor(
    private readonly roomRepository: RoomRepositoryImpl,
    private readonly createRoomCase: CreateRoomUseCase,
    private readonly updateRoomCase: UpdateRoomUseCase,
    private readonly deleteRoomCase: DeleteRoomUseCase,
  ) {}

  @Post()
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Create a new room' })
  @ApiResponse({ status: 201, description: 'Room created successfully' })
  createRoom(@Body() roomDto: CreateRoomDto): Promise<RoomEntity> {
    return this.createRoomCase.execute(roomDto);
  }

  @Get("all")
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all rooms' })
  getAllRoom(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoom();
  }

  @Get("paginated")
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all rooms paginated' })
  getAllRoomPaginated(@Query('page', ParseIntPipe) page: number, @Query('limit', ParseIntPipe) limit: number): Promise<{ data: RoomEntity[]; total: number; page: number; lastPage: number }> {
    return this.roomRepository.getAllRoomPaginated(page, limit);
  }

  @Get('with-relations')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({
    summary: 'Get all rooms with location, staff, and appointments',
  })
  getAllRoomWithAllRelations(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoomWithAllRelations();
  }

  @Get('with-location')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all rooms with location relation' })
  getAllRoomWithLocation(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoomWithLocation();
  }

  @Get('with-staff')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all rooms with staff relation' })
  getAllRoomWithStaff(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoomWithStaff();
  }

  @Get('with-appointments')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get all rooms with appointments relation' })
  getAllRoomWithAppointments(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoomWithAppointments();
  }

  @Get('ids')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get rooms by array of ids' })
  getRoomByIds(@Query('ids') ids: string): Promise<RoomEntity[]> {
    const idArray = ids.split(',').map((id) => parseInt(id));
    return this.roomRepository.getRoomByIds(idArray);
  }

  @Get(':id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get a room by id' })
  getRoomById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomById(id);
  }

  @Get(':id/with-relations')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({
    summary: 'Get a room by id with location, staff, and appointments',
  })
  getRoomByIdWithAllRelations(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomByIdWithAllRelations(id);
  }

  @Get(':id/with-location')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get a room by id with location relation' })
  getRoomByIdWithLocation(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomByIdWithLocation(id);
  }

  @Get(':id/with-staff')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get a room by id with staff relation' })
  getRoomByIdWithStaff(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomByIdWithStaff(id);
  }

  @Get(':id/with-appointments')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Get a room by id with appointments relation' })
  getRoomByIdWithAppointments(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomByIdWithAppointments(id);
  }

  @Put('update/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Update a room by id' })
  updateRoom(
    @Param('id', ParseIntPipe) id: number,
    @Body() roomDto: UpdateRoomDto,
  ): Promise<RoomEntity | null> {
    return this.updateRoomCase.execute(id, roomDto);
  }

  @Delete('delete/:id')
  @Roles('admin')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiOperation({ summary: 'Delete a room by id' })
  deleteRoom(@Param('id') id: number): Promise<string> {
    return this.deleteRoomCase.execute(id);
  }
}
