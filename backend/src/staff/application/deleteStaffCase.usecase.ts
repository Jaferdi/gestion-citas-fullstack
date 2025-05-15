import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { StaffRepositoryImpl } from '../infrastructure/repositories/staff.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class DeleteStaffCase {
  constructor(private readonly staffRepository: StaffRepositoryImpl) {}

  async execute(staffId: number): Promise<string> {
    try {
      const staff = await this.staffRepository.getStaffById(staffId);

      if (!staff) {
        throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
      }

      await this.staffRepository.deleteStaffById(staffId);
      return 'Staff deleted successfully';
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This staff member has been deleted by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
