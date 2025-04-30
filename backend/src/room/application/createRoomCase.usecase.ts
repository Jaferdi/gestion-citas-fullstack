import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateRoomDto } from '../infrastructure/dto/create-room.dto';
import { RoomRepositoryImpl } from '../infrastructure/repositories/room.repository.impl';
import { RoomEntity } from '../infrastructure/entities/room.entity';
import { LocationRepositoryImpl } from 'src/location/infrastructure/repositories/location.repository.impl';

@Injectable()
export class CreateRoomUseCase {
  constructor(
    private readonly roomRepository: RoomRepositoryImpl,
    private readonly locationRepository: LocationRepositoryImpl,
  ) {}

  async execute(roomDto: CreateRoomDto): Promise<RoomEntity> {
    const existingLocation = await this.locationRepository.getLocationById(
      roomDto.location,
    );
    if (!existingLocation) {
      throw new HttpException('Location not found', HttpStatus.NOT_FOUND);
    }
    const newRoom = {
      ...roomDto,
      location: existingLocation.id,
    };

    return await this.roomRepository.createRoom(newRoom);
  }
}
