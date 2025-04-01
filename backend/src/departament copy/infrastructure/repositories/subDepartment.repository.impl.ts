import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SubDepartmentRepository } from 'src/departament copy/domian/interfaces/subDepartment.repository';
import { SubDepartmentEntity } from 'src/departament copy/domian/entities/subdepartament.entity';
import { CreateSubDepartmentDto } from 'src/departament copy/domian/dto/create-subdepartment.dto';
import { UpdateDepartamentDto } from 'src/departament/domian/dto/update-departament.dto';
@Injectable()
export class SubDepartmentRepositoryImpl implements SubDepartmentRepository {
  constructor(
    @InjectRepository(SubDepartmentEntity)
    private readonly subDepartmentRepository: Repository<SubDepartmentEntity>,
  ) {}

  //Create Departament
  async createSubDepartment(
    subdepartment: CreateSubDepartmentDto,
  ): Promise<SubDepartmentEntity> {
    const departament = this.subDepartmentRepository.create({
      ...subdepartment,
      department: { id: subdepartment.departmentId },
    });
    return await this.subDepartmentRepository.save(departament);
  }
  //Get all Departments
  getAllSubDepartment(): Promise<SubDepartmentEntity[]> {
    return this.subDepartmentRepository.find({
      relations: ['department','staff'],
    });
  }
  //Get Department by Id
  getSubDepartmentById(id: number): Promise<SubDepartmentEntity | null> {
    return this.subDepartmentRepository.findOne({
      where: { id },
      relations: ['staff', 'department'],
    });
  }
  //Update department
  async updateSubDepartment(
    id: number,
    DepartamentUpdateDto: UpdateDepartamentDto,
  ): Promise<SubDepartmentEntity | null> {
    await this.subDepartmentRepository.update(id, DepartamentUpdateDto);
    return this.getSubDepartmentById(id);
  }
  //Delete department
  async deleteSubDepartmentById(id: number): Promise<void> {
    await this.subDepartmentRepository.delete(id);
  }
}
