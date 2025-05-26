import { CreateDepartmentDto } from '../../infrastructure/dto/create-department.dto';
import { UpdateDepartmentDto } from '../../infrastructure/dto/update-department.dto';
import { DepartmentEntity } from '../../infrastructure/entities/departament.entity';

export interface DepartamentRepository {
  createDepartment(
    Departament: CreateDepartmentDto,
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
    Departament: UpdateDepartmentDto,
  ): Promise<DepartmentEntity | null>;
  deleteDepartmentById(id: number): Promise<void>;
  getDepartmentBycode(code: string): Promise<DepartmentEntity | null>;
  findOne(options: object): Promise<DepartmentEntity | null>;
  getDepartmentByIdWithRelations(id: number): Promise<DepartmentEntity | null>;
  getAllDepartmentWithRelations(): Promise<DepartmentEntity[]>;
}
