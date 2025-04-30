import { CreateRoomDto } from '../../infrastructure/dto/create-room.dto';
import { UpdateRoomDto } from '../../infrastructure/dto/update-room.dto';
import { RoomEntity } from '../../infrastructure/entities/room.entity';

export interface RoomRepository {
  createRoom(room: CreateRoomDto): Promise<RoomEntity>;
  getAllRoom(): Promise<RoomEntity[]>;
  getRoomById(id: number): Promise<RoomEntity | null>;
  updateRoom(id: number, room: UpdateRoomDto): Promise<RoomEntity | null>;
  deleteRoomById(id: number): Promise<void>;
  getRoomByIdWithAllRelations(id: number): Promise<RoomEntity | null>;
  getAllRoomWithAllRelations(): Promise<RoomEntity[]>;
  getRoomByIdWithLocation(id: number): Promise<RoomEntity | null>;
  getAllRoomWithLocation(): Promise<RoomEntity[]>;
  getRoomByIdWithStaff(id: number): Promise<RoomEntity | null>;
  getAllRoomWithStaff(): Promise<RoomEntity[]>;
  getRoomByIdWithAppointments(id: number): Promise<RoomEntity | null>;
  getAllRoomWithAppointments(): Promise<RoomEntity[]>;
  getAllRoomPaginated(
    page,
    limit,
  ): Promise<{
    data: RoomEntity[];
    total: number;
    page: number;
    lastPage: number;
  }>;
}
