import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { SubDepartmentRepositoryImpl } from 'src/departament copy/infrastructure/repositories/subDepartment.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { UpdateSubDepartmentDto } from 'src/departament copy/domian/dto/update-subdepartment.dto';
import { SubDepartmentEntity } from 'src/departament copy/domian/entities/subdepartament.entity';

@Injectable()
export class UpdateSubDepartmentCase {
  constructor(
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(id: number, updateSubDepartmentDto: UpdateSubDepartmentDto): Promise<SubDepartmentEntity> {
    const subdepartment = await this.subDepartmentRepository.getSubDepartmentById(id);
    
    if (!subdepartment) {
      throw new HttpException(`SubDepartment with id ${id} not found`, HttpStatus.NOT_FOUND);
    }

    let departmentId = subdepartment.department?.id; 

    if (updateSubDepartmentDto.department) {
      const departmentExists = await this.departmentRepository.getDepartmentById(updateSubDepartmentDto.department);
      
      if (!departmentExists) {
        throw new HttpException(
          `Department with id ${updateSubDepartmentDto.department} not found`,
          HttpStatus.BAD_REQUEST,
        );
      }
      departmentId = departmentExists.id; 
    }

    const updatedSubDepartment = await this.subDepartmentRepository.updateSubDepartment(id, {
      ...updateSubDepartmentDto,  
      department: departmentId,   
    });

    if (!updatedSubDepartment) {
      throw new HttpException(
        `Failed to update subDepartment with id ${id}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    return updatedSubDepartment;
  }
}
