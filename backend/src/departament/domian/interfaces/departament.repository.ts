import { CreateDepartamentDto } from "../dto/create-departament.dto";
import { UpdateDepartamentDto } from "../dto/update-departament.dto";
import { DepartmentEntity } from "../entities/departament.entity";

export interface DepartamentRepository {
  createDepartament(Departament: CreateDepartamentDto): Promise<DepartmentEntity>;
  getAllDepartament(): Promise<DepartmentEntity[]>;
  getDepartamentById(id: number): Promise<DepartmentEntity |null>;
  updateDepartament(id: number, Departament: UpdateDepartamentDto): Promise<DepartmentEntity|null>;
  deleteDepartamentById(id: number): Promise<void>;
}