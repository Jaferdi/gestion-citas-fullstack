// room.module.ts
import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoomEntity } from './infrastructure/entities/room.entity';
import { RoomRepositoryImpl } from './infrastructure/repositories/room.repository.impl';
import { LocationModule } from '../location/location.module';
import { RoomController } from './infrastructure/room.controller';
import { CreateRoomUseCase } from './application/createRoomCase.usecase';
import { DeleteRoomUseCase } from './application/deleteRoomCase.usecase';
import { UpdateRoomUseCase } from './application/updateRoomCase.usecase';

@Module({
  imports: [
    TypeOrmModule.forFeature([RoomEntity]),
    forwardRef(() => LocationModule),
  ],
  controllers: [RoomController],
  providers: [
    CreateRoomUseCase,
    RoomRepositoryImpl,
    DeleteRoomUseCase,
    UpdateRoomUseCase,
  ],
  exports: [RoomRepositoryImpl],
})
export class RoomModule {}
