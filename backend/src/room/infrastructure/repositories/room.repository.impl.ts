import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { RoomRepository } from 'src/room/domain/interfaces/room.repository';
import { CreateRoomDto } from 'src/room/infrastructure/dto/create-room.dto';
import { RoomEntity } from 'src/room/infrastructure/entities/room.entity';
import { UpdateRoomDto } from 'src/room/infrastructure/dto/update-room.dto';
import { OfficeEntity } from 'src/offices/infrastructure/entities/office.entity';

@Injectable()
export class RoomRepositoryImpl implements RoomRepository {
  constructor(
    @InjectRepository(RoomEntity)
    private readonly roomRepository: Repository<RoomEntity>,
  ) {}
  async createRoom(roomDto: CreateRoomDto): Promise<RoomEntity> {
    const roomEntity = this.roomRepository.create({
      ...roomDto,
      office: roomDto.office ? { id: roomDto.office } : undefined,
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
        relations: ['offices'],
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
      office: roomDto.office ? { id: roomDto.office } : room?.office,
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
      relations: ['offices', 'staff', 'appointments'],
    });
  }
  getAllRoomWithAllRelations(): Promise<RoomEntity[]> {
    return this.roomRepository.find({
      relations: ['offices', 'staff', 'appointments'],
    });
  }

  async findByIds(ids: number[]): Promise<RoomEntity[]> {
    return await this.roomRepository.findByIds(ids);
  }
}
