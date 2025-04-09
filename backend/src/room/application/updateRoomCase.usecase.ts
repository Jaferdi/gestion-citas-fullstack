import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { RoomRepositoryImpl } from '../infrastructure/repositories/room.repository.impl';
import { UpdateRoomDto } from '../infrastructure/dto/update-room.dto';
import { RoomEntity } from '../infrastructure/entities/room.entity';
import { LocationRepositoryImpl } from 'src/location/infrastructure/repositories/location.repository.impl';

@Injectable()
export class UpdateRoomUseCase {
  constructor(
    private readonly roomRepository: RoomRepositoryImpl,
    private readonly locationRepository: LocationRepositoryImpl,
  ) {}

  async execute(id: number, roomDto: UpdateRoomDto): Promise<RoomEntity> {
    const room = await this.roomRepository.getRoomById(id);
    if (!room) {
      throw new HttpException(
        `Room with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    if (roomDto.location) {
      const location = await this.locationRepository.getLocationById(
        roomDto.location,
      );
      if (!location) {
        throw new HttpException('Location not found', HttpStatus.NOT_FOUND);
      }
    }

    const updatedData = {
      ...roomDto,
      location: roomDto.location ?? room.location?.id,
    };

    const updatedRoom = await this.roomRepository.updateRoom(id, updatedData);
    if (!updatedRoom) {
      throw new HttpException(
        `Failed to update room with id ${id}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    return updatedRoom;
  }
}
