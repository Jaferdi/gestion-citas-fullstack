import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';
import { ProceduresEntity } from 'src/procedures/infrastructure/entities/procedures.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';

@Entity('users')
export class UsersEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstname: string;

  @Column()
  lastname: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({ unique: true })
  dni?: string;

  @Column({ nullable: true })
  phoneNumber?: string;

  @Column({ default: 'ciudadano' })
  role: 'ciudadano' | 'administrador';

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @OneToMany(() => ProceduresEntity, (procedures) => procedures.user)
  procedures: ProceduresEntity[];

  @OneToMany(() => AppointmentEntity, (appointment) => appointment.user)
  appointments: AppointmentEntity[];
}
