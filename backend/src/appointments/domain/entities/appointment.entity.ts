import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UsersEntity } from 'src/users/domain/entities/user.entity';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';
import { ProceduresEntity } from 'src/procedures/domain/entities/procedures.entity';
import { DepartmentEntity } from 'src/departament/domian/entities/departament.entity';
import { SubDepartmentEntity } from 'src/subdepartment/domian/entities/subdepartament.entity';

@Entity({ name: 'appointments' })
export class AppointmentEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({nullable: false })
  description: string;

  @Column({ type: 'timestamp', nullable: false })
  date: Date;

  @Column({ type: 'enum', enum: ['pending', 'in_progress', 'completed', 'declined'], default: 'pending', nullable: false })
  status: 'pending' | 'in_progress' | 'completed' | 'declined';

  @Column({ type: 'varchar', length: 10, unique: true, nullable: false })
  code: string;

  @Column({ type: 'boolean', default: false })
  isCita: boolean;

  @ManyToOne(() => UsersEntity, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: UsersEntity;

  @ManyToOne(() => StaffEntity, { nullable: false })
  @JoinColumn({ name: 'staff_id' })
  staff: StaffEntity;

  @ManyToOne(() => ProceduresEntity, { nullable: false })
  @JoinColumn({ name: 'procedure_id' })
  procedure: ProceduresEntity;

  @ManyToOne(() => DepartmentEntity, { nullable: false })
  @JoinColumn({ name: 'department_id' })
  department: DepartmentEntity;

  @ManyToOne(() => SubDepartmentEntity, { nullable: false })
  @JoinColumn({ name: 'subdepartment_id' })
  subdepartment: SubDepartmentEntity;

}

