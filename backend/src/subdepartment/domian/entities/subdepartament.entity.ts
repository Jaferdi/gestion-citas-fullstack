import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';
import { DepartmentEntity } from 'src/departament/domian/entities/departament.entity';
import { ProceduresEntity } from 'src/procedures/domain/entities/procedures.entity';

@Entity('subdepartments')
export class SubDepartmentEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({default:""})
  description: string;

  @Column({default:" ",nullable:true})
  phoneNumber: string;

  @Column({unique:true , default:" "})
  code:string

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ManyToOne(() => DepartmentEntity, (department) => department.subdepartments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'departmentId' })
  department: DepartmentEntity; 

  @OneToMany(() => StaffEntity, (staff) => staff.subdepartment, { cascade: true })
  staff: StaffEntity[];

  @OneToMany(() => ProceduresEntity, (procedures) => procedures.subdepartment)
  procedures: ProceduresEntity[];
}
