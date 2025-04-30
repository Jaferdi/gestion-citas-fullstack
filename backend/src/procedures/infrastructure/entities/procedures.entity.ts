import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';
import { UsersEntity } from 'src/users/domain/entities/user.entity';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';
import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';

@Entity('procedures')
export class ProceduresEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ default: '' })
  description: string;

  @Column({ default: 'pending' })
  status: string;

  @Column({ type: 'json', nullable: true })
  requiredFiles?: string[];

  @Column({ type: 'json', nullable: true })
  uploadedFiles: string[];

  @ManyToOne(() => DepartmentEntity, (department) => department.procedures)
  @JoinColumn({ name: 'department_id' })
  department: DepartmentEntity;

  @ManyToOne(
    () => SubDepartmentEntity,
    (subdepartment) => subdepartment.procedures,
  )
  @JoinColumn({ name: 'subdepartment_id' })
  subdepartment?: SubDepartmentEntity;

  @OneToMany(() => AppointmentEntity, (appointment) => appointment.procedure)
  appointments: AppointmentEntity[];

  @ManyToOne(() => UsersEntity, (user) => user.procedures)
  @JoinColumn({ name: 'user_id' })
  user: UsersEntity;

  @ManyToOne(() => StaffEntity, (staff) => staff.procedures)
  @JoinColumn({ name: 'staff_id' })
  staff: StaffEntity;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
