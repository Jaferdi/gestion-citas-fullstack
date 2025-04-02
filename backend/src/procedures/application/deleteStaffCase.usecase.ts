// import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
// import { ProceduresRepositoryImpl } from '../infrastructure/repositories/procedures.repository.impl';

// @Injectable()
// export class DeleteStaffCase {
//   constructor(private readonly staffRepository: ProceduresRepositoryImpl) {}

//   async execute(staffId: number): Promise<string> {
//     const staff = await this.staffRepository.getStaffById(staffId);
    
//     if (!staff) {
//       throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
//     }

//     await this.staffRepository.deleteStaffById(staffId);
//     return 'Staff deleted successfully';
//   }
// }
