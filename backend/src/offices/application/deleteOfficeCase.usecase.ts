import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { officeRepositoryImpl } from '../infrastructure/repositories/office.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class DeleteOfficeCase {
  constructor(private readonly officeRepository: officeRepositoryImpl) {}

  async execute(officeId: number): Promise<string> {
    try {
      const office = await this.officeRepository.getOfficeById(officeId);

      if (!office) {
        throw new HttpException('Office not found', HttpStatus.NOT_FOUND);
      }

      await this.officeRepository.deleteOfficeById(officeId);
      return 'Office deleted successfully';
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This office has been deleted by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('Office not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
