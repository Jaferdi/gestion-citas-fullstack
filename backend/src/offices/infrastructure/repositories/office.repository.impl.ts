import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { OfficeEntity } from 'src/offices/infrastructure/entities/office.entity';
import { CreateOfficeDto } from 'src/offices/infrastructure/dto/create-office.dto';
import { UpdateOfficeDto } from 'src/offices/infrastructure/dto/update-office.dto';
import { OfficeRepository } from 'src/offices/domain/interfaces/office.repository';

@Injectable()
export class officeRepositoryImpl implements OfficeRepository {
  constructor(
    @InjectRepository(OfficeEntity)
    private readonly officeRepository: Repository<OfficeEntity>,
  ) {}
  async createOffice(createOfficeDto: CreateOfficeDto): Promise<OfficeEntity> {
    const officeEntity = this.officeRepository.create({
      ...createOfficeDto,
      department: { id: createOfficeDto.department },
      location: { id: createOfficeDto.location },
    });
    return this.officeRepository.save(officeEntity);
  }
  getAllOffice(): Promise<OfficeEntity[]> {
    return this.officeRepository.find();
  }
  getOfficeById(id: number): Promise<OfficeEntity | null> {
    return this.officeRepository.findOne({ where: { id } });
  }
  async updateOffice(
    id: number,
    officeDto: UpdateOfficeDto,
  ): Promise<OfficeEntity | null> {
    const office = await this.getOfficeById(id);
    const updatedData = {
      ...officeDto,
      department: officeDto.department
        ? { id: officeDto.department }
        : office?.department,
      location: officeDto.location
        ? { id: officeDto.location }
        : office?.department,
    };
    await this.officeRepository.update(id, updatedData);
    return this.getOfficeByIdWithAllRelations(id);
  }

  async deleteOfficeById(id: number): Promise<void> {
    await this.officeRepository.delete(id);
  }

  getOfficeByIdWithAllRelations(id: number): Promise<OfficeEntity | null> {
    return this.officeRepository.findOne({
      where: { id },
      relations: ['department', 'location'],
    });
  }
   async getAllOfficeWithRelations(
     page: number = 1,
     limit: number = 10,
   ): Promise<{ data: OfficeEntity[]; total: number; page: number; lastPage: number }> {
     const [data, total] = await this.officeRepository.findAndCount({
       relations: ['department', 'location'],
       skip: (page - 1) * limit,
       take: limit,
     });
 
     return {
       data,
       total,
       page,
       lastPage: Math.ceil(total / limit),
     };
   }
  }

