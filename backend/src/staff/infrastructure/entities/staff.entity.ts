import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { ProceduresEntity } from 'src/procedures/infrastructure/entities/procedures.entity';
import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';
import { RoomEntity } from 'src/room/infrastructure/entities/room.entity';
import { Min } from 'class-validator';

@Entity('staff')
export class StaffEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  position: string;

  @Column()
  email: string;

  @Column()
  @Min(8)
  password: string;

  @Column({ default: '', nullable: true })
  phoneNumber: string;

  @Column({ default: '', nullable: true })
  photo: string;
  @Column({
    type: 'enum',
    enum: ['active', 'inactive', 'suspended', 'retired'],
    default: 'active',
  })
  status: 'active' | 'inactive' | 'suspended' | 'retired';

  @Column({ type: 'time', default: '00:00:00' })
  startTime: string;

  @Column({ type: 'time', default: '00:00:00' })
  endTime: string;

  @Column({ type: 'json', nullable: true })
  workDays: string[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @Column({
    type: 'enum',
    enum: ['admin', 'staff'],
    default: 'staff',
  })
  role: 'admin' | 'staff';

  @ManyToOne(() => DepartmentEntity, (department) => department.staff, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'departmentId' })
  department: DepartmentEntity;

  @ManyToOne(
    () => SubDepartmentEntity,
    (subdepartment) => subdepartment.staff,
    {
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({ name: 'subdepartmentId' })
  subdepartment: SubDepartmentEntity;

  @OneToMany(() => ProceduresEntity, (procedures) => procedures.staff,{ onDelete: 'CASCADE' })
  procedures: ProceduresEntity[];

  @OneToMany(() => AppointmentEntity, (appointment) => appointment.staff)
  appointments: AppointmentEntity[];

  @ManyToMany(() => RoomEntity, (room) => room.staff, { onDelete: 'CASCADE' })
  @JoinTable({ name: 'staff_rooms' })
  rooms: RoomEntity[];
}
