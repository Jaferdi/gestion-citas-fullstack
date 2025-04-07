import { CreateSubDepartmentDto } from '../dto/create-subdepartment.dto';
import { UpdateSubDepartmentDto } from '../dto/update-subdepartment.dto';
import { SubDepartmentEntity } from '../entities/subdepartament.entity';

export interface SubDepartmentRepository {
  createSubDepartment(
    SubDepartament: CreateSubDepartmentDto,
  ): Promise<SubDepartmentEntity>;
  getAllSubDepartment(): Promise<SubDepartmentEntity[]>;
  getSubDepartmentById(id: number): Promise<SubDepartmentEntity | null>;
  updateSubDepartment(
    id: number,
    SubDepartament: UpdateSubDepartmentDto,
  ): Promise<SubDepartmentEntity | null>;
  deleteSubDepartmentById(id: number): Promise<void>;
}
