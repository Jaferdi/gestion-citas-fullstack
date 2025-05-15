import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateRoomDto } from '../infrastructure/dto/create-room.dto';
import { RoomRepositoryImpl } from '../infrastructure/repositories/room.repository.impl';
import { RoomEntity } from '../infrastructure/entities/room.entity';
import { officeRepositoryImpl } from 'src/offices/infrastructure/repositories/office.repository.impl';

@Injectable()
export class CreateRoomUseCase {
  constructor(
    private readonly roomRepository: RoomRepositoryImpl,
    private readonly officeRepository: officeRepositoryImpl,
  ) {}

  async execute(roomDto: CreateRoomDto): Promise<RoomEntity> {
    const existingOffice = await this.officeRepository.getOfficeById(
      roomDto.office,
    );
    if (!existingOffice) {
      throw new HttpException('Office not found', HttpStatus.NOT_FOUND);
    }
    const newRoom = {
      ...roomDto,
      offices: existingOffice.id,
    };

    return await this.roomRepository.createRoom(newRoom);
  }
}
