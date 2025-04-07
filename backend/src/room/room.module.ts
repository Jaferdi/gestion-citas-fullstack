// room.module.ts
import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoomEntity } from './domain/entities/room.entity';
import { RoomRepositoryImpl } from './infrastructure/repositories/room.repository.impl';
import { LocationModule } from '../location/location.module'; // Importa LocationModule
import { RoomController } from './infrastructure/room.controller';
import { CreateRoomCase } from './application/createRoomCase.usecase';
import { DeleteRoomCase } from './application/deleteRoomCase.usecase';

@Module({
  imports: [
    TypeOrmModule.forFeature([RoomEntity]), 
    forwardRef(() => LocationModule), 
  ],
  controllers: [RoomController],
  providers: [CreateRoomCase, RoomRepositoryImpl, DeleteRoomCase],
  exports: [RoomRepositoryImpl],
})
export class RoomModule {}
