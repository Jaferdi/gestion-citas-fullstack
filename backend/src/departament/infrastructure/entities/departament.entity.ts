import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
  VersionColumn,
} from 'typeorm';
import { StaffEntity } from 'src/staff/infrastructure/entities/staff.entity';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';
import { ProceduresEntity } from 'src/procedures/infrastructure/entities/procedures.entity';
import { AppointmentEntity } from 'src/appointments/infrastructure/entities/appointment.entity';
import { OfficeEntity } from 'src/offices/infrastructure/entities/office.entity';
import { LocationEntity } from 'src/location/infrastructure/entities/location.entity';

@Entity('departments')
export class DepartmentEntity {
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

  @OneToMany(() => StaffEntity, (staff) => staff.department, { cascade: true })
  staff: StaffEntity[];

  @OneToMany(
    () => SubDepartmentEntity,
    (subdepartment) => subdepartment.department,
    {
      cascade: true,
    },
  )
  subdepartments: SubDepartmentEntity[];

  @OneToMany(() => ProceduresEntity, (procedures) => procedures.department)
  procedures: ProceduresEntity[];

  @OneToMany(() => AppointmentEntity, (appointment) => appointment.department)
  appointments: AppointmentEntity[];

  @OneToMany(() => OfficeEntity, (office) => office.department)
  offices: OfficeEntity[];

  @ManyToMany(() => LocationEntity, (location) => location.departments)
  locations: LocationEntity[];

  @VersionColumn()
  version: number;
}
