import { CreateDepartamentDto } from '../../infrastructure/dto/create-departament.dto';
import { UpdateDepartamentDto } from '../../infrastructure/dto/update-departament.dto';
import { DepartmentEntity } from '../../infrastructure/entities/departament.entity';

export interface DepartamentRepository {
  createDepartment(
    Departament: CreateDepartamentDto,
  ): Promise<DepartmentEntity>;
  getAllDepartments(): Promise<DepartmentEntity[]>;
  getAllDepartmentPaginated(
    page,
    limit,
  ): Promise<{
    data: DepartmentEntity[];
    total: number;
    page: number;
    lastPage: number;
  }>;
  getDepartmentById(id: number): Promise<DepartmentEntity | null>;
  updateDepartment(
    id: number,
    Departament: UpdateDepartamentDto,
  ): Promise<DepartmentEntity | null>;
  deleteDepartmentById(id: number): Promise<void>;
  getDepartmentBycode(code: string): Promise<DepartmentEntity | null>;
  findOne(options: object): Promise<DepartmentEntity | null>;
  getDepartmentByIdWithRelations(id: number): Promise<DepartmentEntity | null>;
  getAllDepartmentWithRelations(): Promise<DepartmentEntity[]>;
}
