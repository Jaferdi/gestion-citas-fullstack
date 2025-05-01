import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SubDepartmentRepository } from 'src/subdepartment/domian/interfaces/subDepartment.repository';
import { SubDepartmentEntity } from 'src/subdepartment/infrastructure/entities/subdepartament.entity';
import { CreateSubDepartmentDto } from 'src/subdepartment/infrastructure/dto/create-subdepartment.dto';
import { UpdateSubDepartmentDto } from 'src/subdepartment/infrastructure/dto/update-subdepartment.dto';
@Injectable()
export class SubDepartmentRepositoryImpl implements SubDepartmentRepository {
  constructor(
    @InjectRepository(SubDepartmentEntity)
    private readonly subDepartmentRepository: Repository<SubDepartmentEntity>,
  ) {}

  //Create subDepartament
  async createSubDepartment(
    subdepartment: CreateSubDepartmentDto,
  ): Promise<SubDepartmentEntity> {
    const subdepartament = this.subDepartmentRepository.create({
      ...subdepartment,
      department: { id: subdepartment.department },
    });
    return await this.subDepartmentRepository.save(subdepartament);
  }
  //Get all subDepartament
  async getAllSubDepartmentPaginated(
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: SubDepartmentEntity[];
    total: number;
    page: number;
    lastPage: number;
  }> {
    const [data, total] = await this.subDepartmentRepository.findAndCount({
      relations: ['department', 'staff'],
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
  getAllSubDepartment(): Promise<SubDepartmentEntity[]> {
    return this.subDepartmentRepository.find({});
  }
  //Get subDepartament by Id
  getSubDepartmentById(id: number): Promise<SubDepartmentEntity | null> {
    return this.subDepartmentRepository.findOne({
      where: { id },
      relations: ['staff', 'department'],
    });
  }
  //Update subDepartament
  async updateSubDepartment(
    id: number,
    subDepartamentUpdateDto: UpdateSubDepartmentDto,
  ): Promise<SubDepartmentEntity | null> {
    const updateData = {
      ...subDepartamentUpdateDto,
      department: subDepartamentUpdateDto.department
        ? { id: subDepartamentUpdateDto.department }
        : undefined,
    };
    await this.subDepartmentRepository.update(id, updateData);
    return this.getSubDepartmentById(id);
  }
  //Delete subDepartament
  async deleteSubDepartmentById(id: number): Promise<void> {
    await this.subDepartmentRepository.delete(id);
  }
  async findOne(options: object): Promise<SubDepartmentEntity | null> {
    return this.subDepartmentRepository.findOne(options);
  }
}
