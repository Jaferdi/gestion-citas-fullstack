import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { officeRepositoryImpl } from '../infrastructure/repositories/office.repository.impl';

@Injectable()
export class DeleteOfficeCase {
  constructor(private readonly officeRepository: officeRepositoryImpl) {}

  async execute(officeId: number): Promise<string> {
    const office = await this.officeRepository.getOfficeById(officeId);
    
    if (!office) {
      throw new HttpException('Office not found', HttpStatus.NOT_FOUND);
    }

    await this.officeRepository.deleteOfficeById(officeId);
    return 'Office deleted successfully';
  }
}
