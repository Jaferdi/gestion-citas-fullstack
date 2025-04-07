// domain/entities/room.entity.ts
import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AppointmentEntity } from 'src/appointments/domain/entities/appointment.entity';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';
import { LocationEntity } from 'src/location/domain/entities/location.entity';

@Entity('rooms')
export class RoomEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  address: string;

  @ManyToOne(() => LocationEntity, (location) => location.room)
  @JoinColumn({ name: 'location_id' })
  location: LocationEntity;

  @ManyToMany(() => StaffEntity, (staff) => staff.rooms, {
    onDelete: 'CASCADE',
  })
  staff?: StaffEntity[];

  @OneToMany(() => AppointmentEntity, (appointment) => appointment.room)
  appointments?: AppointmentEntity[];
}
