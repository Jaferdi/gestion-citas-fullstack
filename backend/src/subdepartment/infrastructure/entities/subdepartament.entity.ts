import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
  VersionColumn,
} from 'typeorm';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { ProceduresEntity } from 'src/procedures/infrastructure/entities/procedures.entity';
import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';

@Entity('subdepartments')
export class SubDepartmentEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ default: '' })
  description: string;

  @Column({ default: ' ', nullable: true })
  phoneNumber: string;

  @Column({ unique: true, default: ' ' })
  code: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ManyToOne(
    () => DepartmentEntity,
    (department) => department.subdepartments,
    {
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn({ name: 'departmentId' })
  department: DepartmentEntity;

  @OneToMany(() => StaffEntity, (staff) => staff.subdepartment, {
    cascade: true,
  })
  staff: StaffEntity[];

  @OneToMany(() => ProceduresEntity, (procedures) => procedures.subdepartment)
  procedures: ProceduresEntity[];

  @OneToMany(
    () => AppointmentEntity,
    (appointment) => appointment.subdepartment,
  )
  appointments: AppointmentEntity[];

  @VersionColumn()
  version: number;
}
