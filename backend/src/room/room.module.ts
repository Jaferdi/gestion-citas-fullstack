import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoomEntity } from './infrastructure/entities/room.entity';
import { RoomRepositoryImpl } from './infrastructure/repositories/room.repository.impl';
import { OfficeModule } from 'src/offices/office.module';
import { RoomController } from './infrastructure/room.controller';
import { CreateRoomUseCase } from './application/use-cases/createRoom.usecase';
import { DeleteRoomUseCase } from './application/use-cases/deleteRoom.usecase';
import { UpdateRoomUseCase } from './application/use-cases/updateRoom.usecase';

@Module({
  imports: [
    TypeOrmModule.forFeature([RoomEntity]),
    forwardRef(() => OfficeModule),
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
