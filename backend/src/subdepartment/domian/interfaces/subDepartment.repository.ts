import { CreateSubDepartmentDto } from '../../infrastructure/dto/create-subdepartment.dto';
import { UpdateSubDepartmentDto } from '../../infrastructure/dto/update-subdepartment.dto';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';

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
