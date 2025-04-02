import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  JoinColumn,
} from 'typeorm';
import { DepartmentEntity } from 'src/departament/domian/entities/departament.entity';
import { SubDepartmentEntity } from 'src/subdepartment/domian/entities/subdepartament.entity';
import { UsersEntity } from 'src/users/domain/entities/user.entity';
import { StaffEntity } from 'src/staff/domain/entities/staff.entity';

@Entity('procedures')
export class ProceduresEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ default: 'pendiente' }) // Ejemplo de valores: pendiente, en proceso, finalizado
  status: string;

  @Column('simple-array', { nullable: true }) // Guardará los nombres de archivos requeridos separados por comas
  archivosRequeridos?: string[];

  @Column('simple-array', { nullable: true }) // Guardará los archivos subidos por el usuario
  archivosSubidos?: string[];

  @ManyToOne(() => DepartmentEntity, (department) => department.procedures)
  @JoinColumn({ name: 'department_id' })
  department: DepartmentEntity;

  @ManyToOne(() => SubDepartmentEntity, (subdepartment) => subdepartment.procedures, { nullable: true })
  @JoinColumn({ name: 'subdepartment_id' })
  subdepartment?: SubDepartmentEntity;
  
  @ManyToOne(() => UsersEntity, (user) => user.procedures)
  @JoinColumn({ name: 'user_id' })
  user: UsersEntity;
  
  @ManyToOne(() => StaffEntity, (staff) => staff.procedures)
  @JoinColumn({ name: 'staff_id' })
  staff: StaffEntity;
  
  @CreateDateColumn()
  createdAt: Date;
}
