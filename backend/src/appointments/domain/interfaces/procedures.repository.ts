import { CreateProcedureDto } from "../dto/create-appointment.dto";
import { UpdateProcedureDto } from "../dto/update-appointment.dto";
import { ProceduresEntity } from "../entities/appointment.entity";

export interface ProceduresRepository {
  createProcedures(procedures: CreateProcedureDto): Promise<ProceduresEntity>;
  getAllProcedures(): Promise<ProceduresEntity[]>;
  getAllProceduresWithAllRelations():Promise<ProceduresEntity[]>;
  getProcedureById(id: number): Promise<ProceduresEntity |null>;
  getProcedureByIdWithAllRelations(id: number): Promise<ProceduresEntity |null>;
  updateProcedures(id: number, Procedures: UpdateProcedureDto): Promise<ProceduresEntity|null>;
  deleteProceduresById(id: number): Promise<void>;
}