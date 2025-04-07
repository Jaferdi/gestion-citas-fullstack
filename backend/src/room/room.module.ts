import { Module } from '@nestjs/common';
import { RoomController } from './infrastructure/room.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoomEntity } from './domain/entities/room.entity';
import { RoomRepositoryImpl } from './infrastructure/repositories/room.repository.impl';
import { CreateRoomCase } from './application/createRoomCase.usecase';
import { DeleteRoomCase } from './application/deleteRoomCase.usecase';
import { LocationModule } from 'src/location/location.module';

@Module({
  imports: [TypeOrmModule.forFeature([RoomEntity]),LocationModule],
  controllers: [RoomController],
  providers: [CreateRoomCase, RoomRepositoryImpl,DeleteRoomCase],
  exports:[RoomRepositoryImpl]
})
export class RoomModule {}
