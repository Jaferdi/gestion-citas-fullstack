import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { ProceduresEntity } from 'src/procedures/infrastructure/entities/procedures.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProcedureDto } from 'src/procedures/infrastructure/dto/create-procedures.dto';
import { UpdateProcedureDto } from 'src/procedures/infrastructure/dto/update-procedures.dto';
import { ProceduresRepository } from 'src/procedures/domain/interfaces/procedures.repository';
@Injectable()
export class ProceduresRepositoryImpl implements ProceduresRepository {
  constructor(
    @InjectRepository(ProceduresEntity)
    private readonly proceduresRepository: Repository<ProceduresEntity>,
  ) {}

  async createProcedures(
    procedures: CreateProcedureDto,
  ): Promise<ProceduresEntity> {
    const prodecuresEntity = this.proceduresRepository.create({
      ...procedures,
      department: { id: procedures.department },
      subdepartment: { id: procedures.subdepartment },
    });
    return this.proceduresRepository.save(prodecuresEntity);
  }
  getAllProcedures(): Promise<ProceduresEntity[]> {
    return this.proceduresRepository.find();
  }

  async getAllProceduresPaginated(
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: ProceduresEntity[];
    total: number;
    page: number;
    lastPage: number;
  }> {
    const [data, total] = await this.proceduresRepository.findAndCount({
      relations: ['department', 'subdepartment'],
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

  getAllProceduresWithAllRelations(): Promise<ProceduresEntity[]> {
    return this.proceduresRepository.find({
      relations: ['department', 'subdepartment'],
    });
  }
  getProcedureById(id: number): Promise<ProceduresEntity | null> {
    return this.proceduresRepository.findOne({
      where: { id },
    });
  }
  getProcedureByIdWithAllRelations(
    id: number,
  ): Promise<ProceduresEntity | null> {
    return this.proceduresRepository.findOne({
      where: { id },
      relations: ['department', 'subdepartment'],
    });
  }
  async updateProcedures(
    id: number,
    procedureDto: UpdateProcedureDto,
  ): Promise<ProceduresEntity | null> {
    const procedure = await this.getProcedureById(id);
    if (!procedure) {
      throw new HttpException(
        `Procedure with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }
    const updatedData = {
      title: procedureDto.title ?? procedure.title,
      description: procedureDto.description ?? procedure.description,
      priority: procedureDto.priority ?? procedure.priority,
      availability: procedureDto.availability ?? procedure.availability,
      cost: procedureDto.cost ?? procedure.cost,
      requiredFiles: procedureDto.requiredFiles ?? procedure?.requiredFiles,
      department: procedureDto.department
        ? { id: procedureDto.department }
        : procedure.department,
      subdepartment: procedureDto.subdepartment
        ? { id: procedureDto.subdepartment }
        : procedure.subdepartment,
    };

    await this.proceduresRepository.update(id, updatedData);
    return this.getProcedureByIdWithAllRelations(id);
  }

  async deleteProceduresById(id: number): Promise<void> {
    await this.proceduresRepository.delete(id);
  }
}
