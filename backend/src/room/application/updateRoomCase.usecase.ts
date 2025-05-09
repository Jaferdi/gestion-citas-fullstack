import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { RoomRepositoryImpl } from '../infrastructure/repositories/room.repository.impl';
import { UpdateRoomDto } from '../infrastructure/dto/update-room.dto';
import { RoomEntity } from '../infrastructure/entities/room.entity';
import { officeRepositoryImpl } from 'src/offices/infrastructure/repositories/office.repository.impl';

@Injectable()
export class UpdateRoomUseCase {
  constructor(
    private readonly roomRepository: RoomRepositoryImpl,
    private readonly officeRepository: officeRepositoryImpl,
  ) {}

  async execute(id: number, roomDto: UpdateRoomDto): Promise<RoomEntity> {
    const room = await this.roomRepository.getRoomById(id);
    if (!room) {
      throw new HttpException(
        `Room with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    if (roomDto.office) {
      const office = await this.officeRepository.getOfficeById(
        roomDto.office,
      );
      if (!office) {
        throw new HttpException('Office not found', HttpStatus.NOT_FOUND);
      }
    }

    const updatedData = {
      ...roomDto,
      offices: roomDto.office ?? room.office?.id,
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
