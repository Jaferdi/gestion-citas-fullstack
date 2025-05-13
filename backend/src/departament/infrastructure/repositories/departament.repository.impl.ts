import { Injectable } from '@nestjs/common';
import { DepartamentRepository } from 'src/departament/domian/interfaces/departament.repository';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { Repository, In } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateDepartamentDto } from 'src/departament/infrastructure/dto/create-departament.dto';
import { UpdateDepartamentDto } from 'src/departament/infrastructure/dto/update-departament.dto';

@Injectable()
export class DepartamentRepositoryImpl implements DepartamentRepository {
  constructor(
    @InjectRepository(DepartmentEntity)
    private readonly departmentRepository: Repository<DepartmentEntity>,
  ) {}

  //Create Departament
  async createDepartment(
    department: CreateDepartamentDto,
  ): Promise<DepartmentEntity> {
    const departament = this.departmentRepository.create(department);
    return await this.departmentRepository.save(departament);
  }
  //Get all Departments paginated
  async getAllDepartmentPaginated(
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: DepartmentEntity[];
    total: number;
    page: number;
    lastPage: number;
  }> {
    const [data, total] = await this.departmentRepository.findAndCount({
      relations: [
        'subdepartments',
        'staff',
        'procedures',
        'appointments',
      ],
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

  getAllDepartment(): Promise<DepartmentEntity[]> {
    return this.departmentRepository.find({
      relations: [
      'subdepartments',
      'subdepartments.procedures',

      ]
    });
  }

  
  //Get all Departments with relations
  getAllDepartmentWithRelations(): Promise<DepartmentEntity[]> {
    return this.departmentRepository.find({
      relations: ['subdepartments', 'staff'],
    });
  }
  //Get Department by Id
  async getDepartmentById(id: number): Promise<DepartmentEntity | null> {
    return await this.departmentRepository.findOne({
      where: { id },
    });
  }
  //Get Department by Id with relations
  async getDepartmentByIdWithRelations(
    id: number,
  ): Promise<DepartmentEntity | null> {
    return await this.departmentRepository.findOne({
      where: { id },
      relations: ['subdepartments', 'staff'],
    });
  }

  //Update department
  async updateDepartment(
    id: number,
    DepartamentUpdateDto: UpdateDepartamentDto,
  ): Promise<DepartmentEntity | null> {
    await this.departmentRepository.update(id, DepartamentUpdateDto);
    return this.getDepartmentById(id);
  }
  //Delete department
  async deleteDepartmentById(id: number): Promise<void> {
    await this.departmentRepository.delete(id);
  }
  //Get Deparment by Code
  getDepartmentBycode(code: string): Promise<DepartmentEntity | null> {
    return this.departmentRepository.findOne({ where: { code } });
  }
  getDepartmentByIds(
    ids: number[],
  ): Promise<DepartmentEntity[] | null> {
    return this.departmentRepository.findBy({ id: In(ids) });
  }
  //Get One for CodeGenerationServices
  async findOne(options: object): Promise<DepartmentEntity | null> {
    return this.departmentRepository.findOne(options);
  }
  
  //Get locations by department id
  async getLocationsByDepartmentId(departmentId: number) {
    const department = await this.departmentRepository.findOne({
      where: { id: departmentId },
      relations: ['offices', 'offices.location', 'offices.room'],
    });

    if (!department) return [];
    const locationMap = new Map();
    
    department.offices.forEach(office => {
      if (office.location) {
        if (!locationMap.has(office.location.id)) {
          locationMap.set(office.location.id, {
            ...office.location,
            offices: []
          });
        }
        locationMap.get(office.location.id).offices.push(office);
      }
    });

    return Array.from(locationMap.values());
  }

}
