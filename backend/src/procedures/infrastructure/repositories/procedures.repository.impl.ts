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
  getProceduresById(id: number): Promise<ProceduresEntity | null> {
    return this.proceduresRepository.findOne({
      where:{id}
    })
  }
  getProceduresByIdWithAllRelations(id: number): Promise<ProceduresEntity | null> {
    return this.proceduresRepository.findOne({
      where:{id},
      relations: ['department','subdeparment','user','staff']
    })
  }
  async updateProcedures(id: number, Procedures: UpdateProcedureDto): Promise<ProceduresEntity | null> {
    throw new Error('Method not implemented.');
  }
  async deleteProceduresById(id: number): Promise<void> {
    await this.proceduresRepository.delete(id);
  }

  // getAllStaff(): Promise<StaffEntity[]> {
  //   return this.staffRepository.find({
  //     relations: ['department', 'subdepartment'],
  //   });
  // }

  // async getStaffById(id: number): Promise<StaffEntity | null> {
  //   return this.staffRepository.findOne({
  //     where: { id },
  //     relations: ['department', 'subdepartment'], 
  //   });
  // }
  

  // async updateStaff(
  //   id: number,
  //   staffUpdateDto: UpdateStaffDto,
  // ): Promise<StaffEntity | null> {
  //   const updateData = {
  //     ...staffUpdateDto,
  //     department: staffUpdateDto.department
  //       ? { id: staffUpdateDto.department }
  //       : undefined,
  //     subdepartment: staffUpdateDto.subdepartment
  //       ? { id: staffUpdateDto.subdepartment }
  //       : undefined,
  //   };
  //   await this.staffRepository.update(id, updateData);
  //   return this.getStaffById(id);
  // }
  // async deleteStaffById(id: number): Promise<void> {
  //   await this.staffRepository.delete(id);
  // }

  // getStaffByEmail(email: string): Promise<StaffEntity | null> {
  //   return this.staffRepository.findOne({ where: { email } });
  // }
  // getStaffByPosition(position: string): Promise<StaffEntity[]> {
  //   return this.staffRepository.find({ where: { position } });
  // }
}
