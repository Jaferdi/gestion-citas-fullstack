import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { DepartmentEntity } from 'src/departament/infrastructure/entities/departament.entity';
import { UpdateDepartamentDto } from 'src/departament/infrastructure/dto/update-departament.dto';

@Injectable()
export class UpdateDepartmentCase {
  constructor(
    private readonly departmentRepository: DepartamentRepositoryImpl,
  ) {}

  async execute(
    id: number,
    updataDepartmentDto: UpdateDepartamentDto,
  ): Promise<DepartmentEntity | null> {
    const departament = await this.departmentRepository.getDepartmentById(id);

    if (!departament) {
      throw new HttpException(
        `Deparment with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    return await this.departmentRepository.updateDepartment(
      id,
      updataDepartmentDto,
    );
  }
}
