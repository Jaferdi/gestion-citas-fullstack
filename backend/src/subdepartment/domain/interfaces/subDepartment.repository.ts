import { CreateSubDepartmentDto } from '../../infrastructure/dto/create-subdepartment.dto';
import { UpdateSubDepartmentDto } from '../../infrastructure/dto/update-subdepartment.dto';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';

export interface SubDepartmentRepository {
  createSubDepartment(
    SubDepartament: CreateSubDepartmentDto,
  ): Promise<SubDepartmentEntity>;
  getAllSubDepartmentPaginated(
    page: number,
    limit: number,
  ): Promise<{
    data: SubDepartmentEntity[];
    total: number;
    page: number;
    lastPage: number;
  }>;
  getSubDepartmentById(id: number): Promise<SubDepartmentEntity | null>;
  updateSubDepartment(
    id: number,
    SubDepartament: UpdateSubDepartmentDto,
  ): Promise<SubDepartmentEntity | null>;
  deleteSubDepartmentById(id: number): Promise<void>;
  findOne(options: object): Promise<SubDepartmentEntity | null>;
  getAllSubDepartment(): Promise<SubDepartmentEntity[]>;
}
