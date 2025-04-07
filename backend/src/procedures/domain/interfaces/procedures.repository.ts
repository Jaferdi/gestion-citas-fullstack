import { CreateProcedureDto } from '../dto/create-procedures.dto';
import { UpdateProcedureDto } from '../dto/update-procedures.dto';
import { ProceduresEntity } from '../entities/procedures.entity';

export interface ProceduresRepository {
  createProcedures(procedures: CreateProcedureDto): Promise<ProceduresEntity>;
  getAllProcedures(): Promise<ProceduresEntity[]>;
  getAllProceduresWithAllRelations(): Promise<ProceduresEntity[]>;
  getProcedureById(id: number): Promise<ProceduresEntity | null>;
  getProcedureByIdWithAllRelations(
    id: number,
  ): Promise<ProceduresEntity | null>;
  updateProcedures(
    id: number,
    Procedures: UpdateProcedureDto,
  ): Promise<ProceduresEntity | null>;
  deleteProceduresById(id: number): Promise<void>;
}
