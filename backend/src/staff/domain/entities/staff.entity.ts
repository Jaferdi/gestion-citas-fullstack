import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";


@Entity()
export class Staff {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  cargo: string;

  @Column()
  correoElectronico: string;

  @Column()
  contraseña: string;

  @Column({ type: 'time' }) 
  startTime: string; 

  @Column({ type: 'time' }) 
  endTime: string;

  @Column({ type: 'simple-array' }) 
  workDays: string[]
}