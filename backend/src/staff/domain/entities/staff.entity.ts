import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
@Entity()
export class StaffEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  position: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;
  
  @Column()
  phoneNumber: string;

  @Column({ type: 'enum', enum: ['active', 'inactive', 'suspended', 'retired'], default: 'active' })
  status: 'active' | 'inactive' | 'suspended' | 'retired';
  
  @Column({ type: 'time' }) 
  startTime: string; 

  @Column({ type: 'time' }) 
  endTime: string;

  @Column({ type: 'simple-array' }) 
  workDays: string[]

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

}