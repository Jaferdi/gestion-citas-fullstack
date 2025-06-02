import { CreateOfficeDto } from '../../infrastructure/dto/create-office.dto';
import { UpdateOfficeDto } from '../../infrastructure/dto/update-office.dto';
import { OfficeEntity } from '../../infrastructure/entities/office.entity';

export interface OfficeRepository {
  createOffice(office: CreateOfficeDto): Promise<OfficeEntity>;
  getAllOffice(): Promise<OfficeEntity[]>;
  getOfficeById(id: number): Promise<OfficeEntity | null>;
  updateOffice(
    id: number,
    office: UpdateOfficeDto,
  ): Promise<OfficeEntity | null>;
  deleteOfficeById(id: number): Promise<void>;
  getAllOfficeWithRelations(
    page,
    limit,
  ): Promise<{
    data: OfficeEntity[];
    total: number;
    page: number;
    lastPage: number;
  }>;
}
