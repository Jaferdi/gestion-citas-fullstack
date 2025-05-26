import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ProceduresRepositoryImpl } from '../../infrastructure/repositories/procedures.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class DeleteProcedureUseCase {
  constructor(private readonly procedureRepository: ProceduresRepositoryImpl) {}

  async execute(procedureId: number): Promise<string> {
    try {
      const procedure =
        await this.procedureRepository.getProcedureById(procedureId);

      if (!procedure) {
        throw new HttpException('procedure not found', HttpStatus.NOT_FOUND);
      }

      await this.procedureRepository.deleteProceduresById(procedureId);
      return 'Procedure deleted successfully';
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This procedure has been deleted by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Procedure not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
