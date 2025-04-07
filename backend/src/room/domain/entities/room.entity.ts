// domain/entities/room.entity.ts
import { Column, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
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
  location: string; 

  @ManyToOne(() => LocationEntity, (location) => location.rooms) 
  locationEntity: LocationEntity;

  @ManyToMany(() => StaffEntity, (staff) => staff.rooms) 
  staff: StaffEntity[];

  @OneToMany(() => AppointmentEntity, (appointment) => appointment.room) 
  appointments: AppointmentEntity[];
}
