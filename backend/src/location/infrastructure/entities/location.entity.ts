import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { OfficeEntity } from 'src/offices/infrastructure/entities/office.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
  VersionColumn,
} from 'typeorm';

@Entity('locations')
export class LocationEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  postalCode: string;

  @Column({ default: true })
  autonomous_community: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @ManyToMany(() => DepartmentEntity, (department) => department.locations)
  @JoinTable({
    name: 'location_departments',
    joinColumn: { name: 'location_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'department_id', referencedColumnName: 'id' },
  })
  departments: DepartmentEntity[];

  @OneToMany(() => OfficeEntity, (office) => office.location)
  offices: OfficeEntity[];

  @VersionColumn()
  version: number;
}
