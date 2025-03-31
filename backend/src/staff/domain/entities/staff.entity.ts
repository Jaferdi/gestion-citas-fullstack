import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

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
  password: string;

  @Column({default:""})
  phoneNumber: string;

  @Column({
    type: 'enum',
    enum: ['active', 'inactive', 'suspended', 'retired'],
    default: 'active',
  })
  status: 'active' | 'inactive' | 'suspended' | 'retired';

  @Column({ type: 'time' })
  startTime: string;

  @Column({ type: 'time' })
  endTime: string;

  @Column({ type: 'json', nullable: true })
  workDays: string[]; 
  
  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

}
