import { CreateDepartamentDto } from '../dto/create-departament.dto';
import { UpdateDepartamentDto } from '../dto/update-departament.dto';
import { DepartmentEntity } from '../entities/departament.entity';

export interface DepartamentRepository {
  createDepartment(
    Departament: CreateDepartamentDto,
  ): Promise<DepartmentEntity>;
  getAllDepartment(): Promise<DepartmentEntity[]>;
  getDepartmentById(id: number): Promise<DepartmentEntity | null>;
  updateDepartment(
    id: number,
    Departament: UpdateDepartamentDto,
  ): Promise<DepartmentEntity | null>;
  deleteDepartmentById(id: number): Promise<void>;
  getDepartmentBycode(code: string): Promise<DepartmentEntity | null>;
  findOne(options: object): Promise<DepartmentEntity | null>;
  getDepartmentByIdWithRelations(id: number): Promise<DepartmentEntity | null>;
  getAllDepartmentWithRelations(): Promise<DepartmentEntity[]>
}
