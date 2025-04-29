import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { RoomRepository } from 'src/room/domain/interfaces/room.repository';
import { CreateRoomDto } from 'src/room/infrastructure/dto/create-room.dto';
import { RoomEntity } from 'src/room/infrastructure/entities/room.entity';
import { UpdateRoomDto } from 'src/room/infrastructure/dto/update-room.dto';
import { LocationEntity } from 'src/location/infrastructure/entities/location.entity';

@Injectable()
export class RoomRepositoryImpl implements RoomRepository {
  constructor(
    @InjectRepository(RoomEntity)
    private readonly roomRepository: Repository<RoomEntity>,
  ) {}
  async createRoom(roomDto: CreateRoomDto): Promise<RoomEntity> {
    const roomEntity = this.roomRepository.create({
      ...roomDto,
      location: roomDto.location ? { id: roomDto.location } : undefined,
    });
    return this.roomRepository.save(roomEntity);
  }
  getAllRoom(): Promise<RoomEntity[]> {
    return this.roomRepository.find();
  }

   async getAllRoomPaginated(
      page: number = 1,
      limit: number = 10,
    ): Promise<{ data: RoomEntity[]; total: number; page: number; lastPage: number }> {
      const [data, total] = await this.roomRepository.findAndCount({
        relations: ['location'],
        skip: (page - 1) * limit,
        take: limit,
      });
  
      return {
        data,
        total,
        page,
        lastPage: Math.ceil(total / limit),
      };
    }
  getRoomByIds(ids: number[]): Promise<RoomEntity[]> {
    return this.roomRepository.findBy({ id: In(ids) });
  }
  getRoomById(id: number): Promise<RoomEntity | null> {
    return this.roomRepository.findOne({ where: { id } });
  }
  async updateRoom(
    id: number,
    roomDto: UpdateRoomDto,
  ): Promise<RoomEntity | null> {
    const room = await this.getRoomById(id);
    const updatedData = {
      ...roomDto,
      location: roomDto.location ? { id: roomDto.location } : room?.location,
    };
    await this.roomRepository.update(id, updatedData);
    return this.getRoomByIdWithAllRelations(id);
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

  async findByIds(ids: number[]): Promise<RoomEntity[]> {
    return await this.roomRepository.findByIds(ids);
  }
}
