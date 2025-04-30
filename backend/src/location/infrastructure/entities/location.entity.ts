import { OfficeEntity } from 'src/offices/infrastructure/entities/office.entity';
import { RoomEntity } from 'src/room/infrastructure/entities/room.entity';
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

  @Column({ default: true })
  autonomous_community: string

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @OneToMany(() => OfficeEntity, (office) => office.location)
  offices: OfficeEntity[];

  @OneToMany(() => RoomEntity, (room) => room.location) // Relación con Room
  room: RoomEntity[];
}
