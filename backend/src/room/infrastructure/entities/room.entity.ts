// domain/entities/room.entity.ts
import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  VersionColumn,
} from 'typeorm';
import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';
import { OfficeEntity } from 'src/offices/infrastructure/entities/office.entity';

@Entity('rooms')
export class RoomEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  address: string;

  @ManyToOne(() => OfficeEntity, (office) => office.room)
  @JoinColumn({ name: 'office_id' })
  office: OfficeEntity;

  @ManyToMany(() => StaffEntity, (staff) => staff.rooms, {
    onDelete: 'CASCADE',
  })
  staff?: StaffEntity[];

  @OneToMany(() => AppointmentEntity, (appointment) => appointment.room)
  appointments?: AppointmentEntity[];

  @VersionColumn()
  version: number;
}
