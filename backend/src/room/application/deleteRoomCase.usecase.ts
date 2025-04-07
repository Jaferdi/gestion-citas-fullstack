import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { RoomRepositoryImpl } from '../infrastructure/repositories/room.repository.impl';

@Injectable()
export class DeleteRoomUseCase {
  constructor(private readonly roomRepository: RoomRepositoryImpl) {}

  async execute(roomId: number): Promise<string> {
    const room = await this.roomRepository.getRoomById(roomId);
    
    if (!room) {
      throw new HttpException('Room not found', HttpStatus.NOT_FOUND);
    }

    await this.roomRepository.deleteRoomById(roomId);
    return 'Room deleted successfully';
  }
}
