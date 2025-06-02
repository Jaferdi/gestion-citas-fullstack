import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  VersionColumn,
} from 'typeorm';
import { UsersEntity } from 'src/users/domain/entities/user.entity';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';
import { ProceduresEntity } from 'src/procedures/infrastructure/entities/procedures.entity';
import { DepartmentEntity } from 'src/department/infrastructure/entities/department.entity';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';
import { RoomEntity } from 'src/room/infrastructure/entities/room.entity';

@Entity({ name: 'appointments' })
export class AppointmentEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  description: string;

  @Column({ type: 'timestamp', nullable: false })
  date: Date;

  @Column({
    type: 'enum',
    enum: ['pending', 'in_progress', 'completed', 'declined'],
    default: 'pending',
    nullable: false,
  })
  status: 'pending' | 'in_progress' | 'completed' | 'declined';

  @Column({ length: 5, unique: true, default: '' })
  code: string;

  @Column({ type: 'boolean', default: false })
  isCita: boolean;

  @Column({ nullable: true })
  attachmentUrl: string;

  @Column({ nullable: true })
  attachmentName: string;
  
  @Column({ type: 'json', nullable: true })
  additionalAttachments?: Array<{name: string, url: string}>;

  @ManyToOne(() => UsersEntity)
  @JoinColumn({ name: 'user_id' })
  user: UsersEntity;

  @ManyToOne(() => StaffEntity)
  @JoinColumn({ name: 'staff_id' })
  staff: StaffEntity;

  @ManyToOne(() => ProceduresEntity)
  @JoinColumn({ name: 'procedure_id' })
  procedure: ProceduresEntity;

  @ManyToOne(() => DepartmentEntity)
  @JoinColumn({ name: 'department_id' })
  department: DepartmentEntity;

  @ManyToOne(() => SubDepartmentEntity)
  @JoinColumn({ name: 'subdepartment_id' })
  subdepartment: SubDepartmentEntity;

  @ManyToOne(() => RoomEntity, (room) => room.appointments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'room_id' })
  room: RoomEntity;

  @VersionColumn()
  version: number;
}
