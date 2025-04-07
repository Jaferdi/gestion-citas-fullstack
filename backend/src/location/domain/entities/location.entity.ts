import { OfficeEntity } from 'src/offices/domain/entities/office.entity';
import { RoomEntity } from 'src/room/domain/entities/room.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';


@Entity('locations')
export class LocationEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string; 

  @Column()
  postalCode: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @OneToMany(() => OfficeEntity, (office) => office.location)
  offices: OfficeEntity[];

  @OneToMany(() => RoomEntity, (room) => room.locationEntity) // Relación con Room
  rooms: RoomEntity[];

}



