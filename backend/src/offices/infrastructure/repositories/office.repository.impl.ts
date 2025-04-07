import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { OfficeEntity } from 'src/offices/domain/entities/office.entity';
import { CreateOfficeDto } from 'src/offices/domain/dto/create-office.dto';
import { UpdateOfficeDto } from 'src/offices/domain/dto/update-office.dto';
import { officeRepository } from 'src/offices/domain/interfaces/office.repository';

@Injectable()
export class officeRepositoryImpl implements officeRepository {
  constructor(
    @InjectRepository(OfficeEntity)
    private readonly officeRepository: Repository<OfficeEntity>,
  ) {}
  createLocation(createOfficeDto: CreateOfficeDto): Promise<OfficeEntity> {
    const officeEntity = this.officeRepository.create({
      ...createOfficeDto,
      department: { id: createOfficeDto.department },
      location: { id: createOfficeDto.location },
    });
    return this.officeRepository.save(officeEntity);
  }
  getAllLocation(): Promise<LocationEntity[]> {
    return this.officeRepository.find();
  }
  getLocationById(id: number): Promise<LocationEntity | null> {
    return this.officeRepository.findOne({ where: { id } });
  }
  updateLocation(id: number, Location: UpdateLocationDto): Promise<LocationEntity | null> {
    return this.officeRepository.save({ ...Location, id });
  }
  async deleteLocationById(id: number): Promise<void> {
    await this.officeRepository.delete(id);
  }

  
}
