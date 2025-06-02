import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateRoomDto } from '../../infrastructure/dto/create-room.dto';
import { RoomRepositoryImpl } from '../../infrastructure/repositories/room.repository.impl';
import { RoomEntity } from '../../infrastructure/entities/room.entity';
import { officeRepositoryImpl } from 'src/offices/infrastructure/repositories/office.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class CreateRoomUseCase {
  constructor(
    private readonly roomRepository: RoomRepositoryImpl,
    private readonly officeRepository: officeRepositoryImpl,
  ) {}

  async execute(roomDto: CreateRoomDto): Promise<RoomEntity> {
    try {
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
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This room has been created by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Room not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
