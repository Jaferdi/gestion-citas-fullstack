// import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
// import { ProceduresRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';

// @Injectable()
// export class DeleteProcedureCase {
//   constructor(private readonly procedureRepository: ProceduresRepositoryImpl) {}

//   async execute(procedureId: number): Promise<string> {
//     const procedure = await this.procedureRepository.getProcedureById(procedureId);
    
//     if (!procedure) {
//       throw new HttpException('procedure not found', HttpStatus.NOT_FOUND);
//     }

//     await this.procedureRepository.deleteProceduresById(procedureId);
//     return 'Procedure deleted successfully';
//   }
// }
