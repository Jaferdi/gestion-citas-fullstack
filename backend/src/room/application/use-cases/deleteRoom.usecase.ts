import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { RoomRepositoryImpl } from '../../infrastructure/repositories/room.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class DeleteRoomUseCase {
  constructor(private readonly roomRepository: RoomRepositoryImpl) {}

  async execute(roomId: number): Promise<string> {
    try {
      const room = await this.roomRepository.getRoomById(roomId);

      if (!room) {
        throw new HttpException('Room not found', HttpStatus.NOT_FOUND);
      }

      await this.roomRepository.deleteRoomById(roomId);
      return 'Room deleted successfully';
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This room has been deleted by another user. Please reload the data and try again.',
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
