import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateProcedureDto } from '../domain/dto/create-procedures.dto';
import { ProceduresRepositoryImpl } from '../infrastructure/repositories/procedures.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import { ProceduresEntity } from '../domain/entities/procedures.entity';
import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';


@Injectable()
export class CreateProcedureCase {
  constructor( private readonly procedureRepository :  ProceduresRepositoryImpl,private readonly userRepository : UserRepositoryImpl,private readonly staffRepository: StaffRepositoryImpl, private readonly departmentRepository: DepartamentRepositoryImpl , private readonly subDepartmentRepository : SubDepartmentRepositoryImpl) {}

  async execute(procedureDto: CreateProcedureDto): Promise<ProceduresEntity> {
    const department = await this.departmentRepository.getDepartmentById(procedureDto.departmentId);
    if (!department) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }

    const user = await this.userRepository.getUserById(procedureDto.userId);
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    const staff= await this.staffRepository.getStaffById(procedureDto.staffId)
    if (!staff) {
      throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
    }

    const subdepartment = await this.subDepartmentRepository.getSubDepartmentById(procedureDto.subdepartmentId)
    if (!subdepartment) {
      throw new HttpException('Subdeparment not found', HttpStatus.NOT_FOUND);
    }

    const procedure = await this.procedureRepository.createProcedures({
      ...procedureDto,
      departmentId: department.id,
      userId: user?.id,
      staffId:staff.id,
      subdepartmentId:subdepartment.id
    })

    if(!procedure){
      throw new HttpException('Cannot create procedure', HttpStatus.BAD_REQUEST);
    }

    return procedure


    
}
}
