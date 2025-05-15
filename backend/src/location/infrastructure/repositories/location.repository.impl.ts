import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LocationRepository } from 'src/location/domain/interfaces/location.repository';
import { CreateLocationDto } from 'src/location/infrastructure/dto/create-location.dto';
import { UpdateLocationDto } from 'src/location/infrastructure/dto/update-location.dto';
import { LocationEntity } from 'src/location/infrastructure/entities/location.entity';

@Injectable()
export class LocationRepositoryImpl implements LocationRepository {
  constructor(
    @InjectRepository(LocationEntity)
    private readonly locationRepository: Repository<LocationEntity>,
  ) {}
  async createLocation(location: CreateLocationDto): Promise<LocationEntity> {
    const newLocation = this.locationRepository.create({
      ...location,
      departments: location.departments
        ? location.departments.map((id) => ({ id }))
        : undefined,
    });
    return this.locationRepository.save(newLocation);
  }
  async getAllLocationpaginated(
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: LocationEntity[];
    total: number;
    page: number;
    lastPage: number;
  }> {
    const [data, total] = await this.locationRepository.findAndCount({
      relations: ['departments'],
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

  getAllLocation(): Promise<LocationEntity[]> {
    return this.locationRepository.find();
  }
  getLocationById(id: number): Promise<LocationEntity | null> {
    return this.locationRepository.findOne({ where: { id } });
  }
  updateLocation(
    id: number,
    location: UpdateLocationDto,
  ): Promise<LocationEntity | null> {
    return this.locationRepository.save({
      ...location,
      id,
      departments: location.departments
        ? location.departments.map((id) => ({ id }))
        : undefined,
    });
  }
  async deleteLocationById(id: number): Promise<void> {
    await this.locationRepository.delete(id);
  }
  getLocationBypostalCode(postalCode: string): Promise<LocationEntity | null> {
    return this.locationRepository.findOne({
      where: { postalCode: postalCode },
    });
  }

  getLocationByIdWithDepartments(id: number): Promise<LocationEntity | null> {
    return this.locationRepository.findOne({
      where: { id },
      relations: ['departments'],
    });
  }
}
