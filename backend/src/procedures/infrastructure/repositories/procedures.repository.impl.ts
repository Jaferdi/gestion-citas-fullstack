import { Injectable } from '@nestjs/common';
import { ProceduresEntity } from 'src/procedures/domain/entities/procedures.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateProcedureDto } from 'src/procedures/domain/dto/create-procedures.dto';
import { UpdateProcedureDto } from 'src/procedures/domain/dto/update-procedures.dto';
import { ProceduresRepository } from 'src/procedures/domain/interfaces/procedures.repository';
@Injectable()
export class ProceduresRepositoryImpl implements ProceduresRepository {
  constructor(
    @InjectRepository(ProceduresEntity)
    private readonly proceduresRepository: Repository<ProceduresEntity>,
  ) {}
  
  async createProcedures(procedures: CreateProcedureDto): Promise<ProceduresEntity> {
    const prodecuresEntity= this.proceduresRepository.create({
      ...procedures,
      department: {id: procedures.departmentId},
      subdepartment : {id:procedures.subdepartmentId},
      user: {id:procedures.userId},
      staff: {id:procedures.staffId},
    })
    return this.proceduresRepository.save(prodecuresEntity)
  }
  getAllProcedures(): Promise<ProceduresEntity[]> {
    return this.proceduresRepository.find()
  }
  getAllProceduresWithAllRelations(): Promise<ProceduresEntity[]> {
    return this.proceduresRepository.find({
      relations: ['department','subdepartment','user','staff']
    });
  }
  getProcedureById(id: number): Promise<ProceduresEntity | null> {
    return this.proceduresRepository.findOne({
      where:{id}
    })
  }
  getProcedureByIdWithAllRelations(id: number): Promise<ProceduresEntity | null> {
    return this.proceduresRepository.findOne({
      where:{id},
      relations: ['department','subdeparment','user','staff']
    })
  }
  async updateProcedures(id: number, procedureDto: UpdateProcedureDto): Promise<ProceduresEntity | null> {
    const updateData = {
      ...procedureDto,
      department: procedureDto.departmentId
        ? { id: procedureDto.departmentId }
        : undefined,
      subdepartment: procedureDto.subdepartmentId
        ? { id: procedureDto.subdepartmentId }
        : undefined,
      user: procedureDto.userId
        ? { id: procedureDto.userId }
        : undefined,
      staff: procedureDto.staffId
        ? { id: procedureDto.staffId }
        : undefined,
      };
      await this.proceduresRepository.update(id, updateData);
      return this.getProcedureById(id);
  }

  async deleteProceduresById(id: number): Promise<void> {
    await this.proceduresRepository.delete(id);
  }
}
