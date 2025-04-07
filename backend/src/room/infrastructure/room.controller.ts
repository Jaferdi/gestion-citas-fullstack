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
import { CreateRoomDto } from '../domain/dto/create-room.dto';
import { UpdateRoomDto } from '../domain/dto/update-room.dto';
import { RoomRepositoryImpl } from './repositories/room.repository.impl';
import { CreateRoomCase } from '../application/createRoomCase.usecase';
import { DeleteRoomCase } from '../application/deleteRoomCase.usecase';
import { ApiResponse, ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';

@ApiTags('Room')
@Controller('room')
export class RoomController {
  constructor(
    private readonly createRoomCase: CreateRoomCase,
    private readonly roomRepository: RoomRepositoryImpl,
    private readonly deleteRoomCase: DeleteRoomCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new room' })
  @ApiResponse({ status: 201, description: 'Room created successfully' })
  @ApiResponse({ status: 400, description: 'Bad Request' })
  async create(@Body() createRoomDto: CreateRoomDto) {
    return this.createRoomCase.execute(createRoomDto);
  }
  @Get()
  @ApiOperation({ summary: 'Get all rooms' })
  @ApiResponse({ status: 200, description: 'List of all rooms' })
  @ApiResponse({ status: 404, description: 'Rooms not found' })
  async findAll() {
    return this.roomRepository.getAllRoom();
  }
  @Get(':id')
  @ApiOperation({ summary: 'Get a room by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Room found' })
  @ApiResponse({ status: 404, description: 'Room not found' })
  async findOne(@Param('id') id: string) {
    return this.roomRepository.getRoomById(+id);
  }
}
