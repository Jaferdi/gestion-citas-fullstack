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
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RoomEntity } from '../domain/entities/room.entity';
import { CreateRoomDto } from '../domain/dto/create-room.dto';
import { UpdateRoomDto } from '../domain/dto/update-room.dto';
import { RoomRepositoryImpl } from './repositories/room.repository.impl';
import { CreateRoomUseCase } from '../application/createRoomCase.usecase';
import { UpdateRoomUseCase } from '../application/updateRoomCase.usecase';
import { DeleteRoomUseCase } from '../application/deleteRoomCase.usecase';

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
  @ApiOperation({ summary: 'Create a new room' })
  @ApiResponse({ status: 201, description: 'Room created successfully' })
  createRoom(@Body() roomDto: CreateRoomDto): Promise<RoomEntity> {
    return this.createRoomCase.execute(roomDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all rooms' })
  getAllRoom(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoom();
  }

  @Get('with-relations')
  @ApiOperation({
    summary: 'Get all rooms with location, staff, and appointments',
  })
  getAllRoomWithAllRelations(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoomWithAllRelations();
  }

  @Get('with-location')
  @ApiOperation({ summary: 'Get all rooms with location relation' })
  getAllRoomWithLocation(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoomWithLocation();
  }

  @Get('with-staff')
  @ApiOperation({ summary: 'Get all rooms with staff relation' })
  getAllRoomWithStaff(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoomWithStaff();
  }

  @Get('with-appointments')
  @ApiOperation({ summary: 'Get all rooms with appointments relation' })
  getAllRoomWithAppointments(): Promise<RoomEntity[]> {
    return this.roomRepository.getAllRoomWithAppointments();
  }

  @Get('ids')
  @ApiOperation({ summary: 'Get rooms by array of ids' })
  getRoomByIds(@Query('ids') ids: string): Promise<RoomEntity[]> {
    const idArray = ids.split(',').map((id) => parseInt(id));
    return this.roomRepository.getRoomByIds(idArray);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a room by id' })
  getRoomById(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomById(id);
  }

  @Get(':id/with-relations')
  @ApiOperation({
    summary: 'Get a room by id with location, staff, and appointments',
  })
  getRoomByIdWithAllRelations(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomByIdWithAllRelations(id);
  }

  @Get(':id/with-location')
  @ApiOperation({ summary: 'Get a room by id with location relation' })
  getRoomByIdWithLocation(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomByIdWithLocation(id);
  }

  @Get(':id/with-staff')
  @ApiOperation({ summary: 'Get a room by id with staff relation' })
  getRoomByIdWithStaff(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomByIdWithStaff(id);
  }

  @Get(':id/with-appointments')
  @ApiOperation({ summary: 'Get a room by id with appointments relation' })
  getRoomByIdWithAppointments(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<RoomEntity | null> {
    return this.roomRepository.getRoomByIdWithAppointments(id);
  }

  @Put('update/:id')
  @ApiOperation({ summary: 'Update a room by id' })
  updateRoom(
    @Param('id', ParseIntPipe) id: number,
    @Body() roomDto: UpdateRoomDto,
  ): Promise<RoomEntity | null> {
    return this.updateRoomCase.execute(id, roomDto);
  }

  @Delete('delete/:id')
  @ApiOperation({ summary: 'Delete a room by id' })
  deleteRoom(@Param('id') id: number): Promise<string> {
    return this.deleteRoomCase.execute(id);
  }
}
