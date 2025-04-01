import { Injectable } from '@nestjs/common';
import { DepartamentRepository } from 'src/departament/domian/interfaces/departament.repository';
import { DepartmentEntity } from 'src/departament/domian/entities/departament.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateDepartamentDto } from 'src/departament/domian/dto/create-departament.dto';
import { UpdateDepartamentDto } from 'src/departament/domian/dto/update-departament.dto';


@Injectable()
export class DepartamentRepositoryImpl implements DepartamentRepository {
  constructor(
    @InjectRepository(DepartmentEntity)
    private readonly departmentRepository: Repository<DepartmentEntity>,
  ) {}

  //Create Departament
  async createDepartament(department: CreateDepartamentDto): Promise<DepartmentEntity> {
    const departament= this.departmentRepository.create(department)
    return await this.departmentRepository.save(departament);
  }

  getAllDepartament(): Promise<DepartmentEntity[]> {
    return this.departmentRepository.find({
      relations: ['staff'], 
    });
  }

  getDepartamentById(id: number): Promise<DepartmentEntity | null> {
    return this.departmentRepository.findOne({
      where: { id },
      relations: ['staff'],
    });
  }

  async updateDepartament(
    id: number,
    DepartamentUpdateDto: UpdateDepartamentDto,
  ): Promise<DepartmentEntity | null> {
    await this.departmentRepository.update(id, DepartamentUpdateDto);
    return this.getDepartamentById(id);
  }
  async deleteDepartamentById(id: number): Promise<void> {
    await this.departmentRepository.delete(id);
  }

  getDepartmentBycode(code:string):Promise<DepartmentEntity | null>{
    return this.departmentRepository.findOne({where: {code}})
  }

}
