// office.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  VersionColumn,
} from 'typeorm';
import { LocationEntity } from 'src/location/infrastructure/entities/location.entity';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { Max } from 'class-validator';
import { RoomEntity } from 'src/room/infrastructure/entities/room.entity';

@Entity('offices')
export class OfficeEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  floor: string;

  @Column({ nullable: true })
  @Max(8)
  phone: string;

  @ManyToOne(() => LocationEntity, (location) => location.offices)
  location: LocationEntity;

  @ManyToOne(() => DepartmentEntity, (department) => department.offices)
  department: DepartmentEntity;

  @OneToMany(() => RoomEntity, (room) => room.office)
  room: RoomEntity[];

  @VersionColumn()
  version: number;
}
