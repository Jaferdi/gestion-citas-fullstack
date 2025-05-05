import { CreateProcedureDto } from '../../infrastructure/dto/create-procedures.dto';
import { UpdateProcedureDto } from '../../infrastructure/dto/update-procedures.dto';
import { ProceduresEntity } from '../../infrastructure/entities/procedures.entity';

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
  getAllProceduresPaginated(
    page,
    limit,
  ): Promise<{
    data: ProceduresEntity[];
    total: number;
    page: number;
    lastPage: number;
  }>;
}
