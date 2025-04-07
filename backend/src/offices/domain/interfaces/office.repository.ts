import { CreateOfficeDto } from '../dto/create-office.dto';
import { UpdateOfficeDto } from '../dto/update-office.dto';
import { OfficeEntity } from '../entities/office.entity';

export interface officeRepository {
  createOffice(office: CreateOfficeDto): Promise<OfficeEntity>;
  getAllOffice(): Promise<OfficeEntity[]>;
  getOfficeById(id: number): Promise<OfficeEntity | null>;
  updateOffice(
    id: number,
    office: UpdateOfficeDto,
  ): Promise<OfficeEntity | null>;
  deleteOfficeById(id: number): Promise<void>;
}
