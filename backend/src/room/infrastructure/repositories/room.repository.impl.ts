import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { RoomRepository } from 'src/room/domain/interfaces/room.repository';
import { CreateRoomDto } from 'src/room/domain/dto/create-room.dto';
import { RoomEntity } from 'src/room/domain/entities/room.entity';
import { UpdateRoomDto } from 'src/room/domain/dto/update-room.dto';
import { LocationEntity } from 'src/location/domain/entities/location.entity';

@Injectable()
export class RoomRepositoryImpl implements RoomRepository {
  constructor(
    @InjectRepository(RoomEntity)
    private readonly roomRepository: Repository<RoomEntity>,
    private readonly locationRepository: Repository<LocationEntity>,
  ) {}
  async createRoom(room: CreateRoomDto): Promise<RoomEntity> {
    const existingLocation = await this.locationRepository.findOne({
      where: { id: room.location }
    });
    if (!existingLocation) {
      throw new Error('Location not found');
    }
    const roomEntity = this.roomRepository.create({
      ...room,
      location: existingLocation,
    });
    return this.roomRepository.save(roomEntity);
  }
   getAllRoom(): Promise<RoomEntity[]> {
   return this.roomRepository.find();
    
  }
  getRoomById(id: number): Promise<RoomEntity | null> {
    return this.roomRepository.findOne({ where: { id } });
  }
  updateRoom(id: number, room: UpdateRoomDto): Promise<RoomEntity | null> {
    throw new Error('Method not implemented.');
  }
  async deleteRoomById(id: number): Promise<void> {
    await this.roomRepository.delete(id);
  }
  getRoomByIdWithAllRelations(id: number): Promise<RoomEntity | null> {
    return this.roomRepository.findOne({
      where: { id },
      relations: ['location', 'staff', 'appointments'],
    });
  }
  getAllRoomWithAllRelations(): Promise<RoomEntity[]> {
    return this.roomRepository.find({
      relations: ['location', 'staff', 'appointments'],
    });
  }
  getRoomByIdWithLocation(id: number): Promise<RoomEntity | null> {
    return this.roomRepository.findOne({
      where: { id },
      relations: ['location'],
    });
  }
  getAllRoomWithLocation(): Promise<RoomEntity[]> {
    return this.roomRepository.find({
      relations: ['location'],
    });
  }
  getRoomByIdWithStaff(id: number): Promise<RoomEntity | null> {
    return this.roomRepository.findOne({
      where: { id },
      relations: ['staff'],
    });
  }
  getAllRoomWithStaff(): Promise<RoomEntity[]> {
    return this.roomRepository.find({
      relations: ['staff'],
    });
  }
  getRoomByIdWithAppointments(id: number): Promise<RoomEntity | null> {
    return this.roomRepository.findOne({
      where: { id },
      relations: ['appointments'],
    });
  }
  getAllRoomWithAppointments(): Promise<RoomEntity[]> {
    return this.roomRepository.find({
      relations: ['appointments'],
    });
  }
 

  
}
