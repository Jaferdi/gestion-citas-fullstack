import {Injectable } from '@nestjs/common';
import { AppointmentEntity } from 'src/appointments/domain/entities/appointment.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAppointmentDto } from 'src/appointments/domain/dto/create-appointment.dto';
import { UpdateAppointmentDto } from 'src/appointments/domain/dto/update-appointment.dto';
import { AppointmentRepository } from 'src/appointments/domain/interfaces/appointments.repository';
@Injectable()
export class AppointmentRepositoryImpl implements AppointmentRepository {
  constructor(
    @InjectRepository(AppointmentEntity)
    private readonly appointmentRepository: Repository<AppointmentEntity>,
  ) {}
  
  async createAppointment(appointment: CreateAppointmentDto): Promise<AppointmentEntity> {
    const appointmentEntity = this.appointmentRepository.create({
      ...appointment,
      department: { id: appointment.department },  
      subdepartment: { id: appointment.subdepartment },
      user: { id: appointment.user },
      staff: { id: appointment.staff },
      procedure: { id: appointment.procedure },
    });
  
    return this.appointmentRepository.save(appointmentEntity);
  }
  
 async getAllAppointment(): Promise<AppointmentEntity[]> {
    return this.appointmentRepository.find();
  }
  getAllAppointmentWithAllRelations(): Promise<AppointmentEntity[]> {
    return this.appointmentRepository.find({
      relations :['department','subdepartment','staff', 'user', 'procedure']
    })
  }
  getAppointmentById(id: number): Promise<AppointmentEntity | null> {
    return this.appointmentRepository.findOne({where: {id}})
  }
  getAppointmentByIdWithAllRelations(id: number): Promise<AppointmentEntity | null> {
    return this.appointmentRepository.findOne({where: {id},
      relations: ['department','subdepartment','staff', 'user', 'procedure']
    })
  }
  updateAppointment(id: number, appointment: UpdateAppointmentDto): Promise<AppointmentEntity | null> {
    throw new Error('Method not implemented.');
  }
  async deleteAppointmentById(id: number): Promise<void> {
   await this.appointmentRepository.delete(id)
  }
  async getAppointmentByCode(code: string): Promise<AppointmentEntity | null> {
    return this.appointmentRepository.findOne({ where: { code } });
  }
  
  // async createProcedures(procedures: CreateProcedureDto): Promise<ProceduresEntity> {
  //   const prodecuresEntity= this.proceduresRepository.create({
  //     ...procedures,
  //     department: {id: procedures.department},
  //     subdepartment : {id:procedures.subdepartment},
  //     user: {id:procedures.user},
  //     staff: {id:procedures.staff},
  //   })
  //   return this.proceduresRepository.save(prodecuresEntity)
  // }
  // getAllProcedures(): Promise<ProceduresEntity[]> {
  //   return this.proceduresRepository.find()
  // }
  // getAllProceduresWithAllRelations(): Promise<ProceduresEntity[]> {
  //   return this.proceduresRepository.find({
  //     relations: ['department','subdepartment','user','staff']
  //   });
  // }
  // getProcedureById(id: number): Promise<ProceduresEntity | null> {
  //   return this.proceduresRepository.findOne({
  //     where:{id}
  //   })
  // }
  // getProcedureByIdWithAllRelations(id: number): Promise<ProceduresEntity | null> {
  //   return this.proceduresRepository.findOne({
  //     where:{id},
  //     relations: ['department','subdepartment','user','staff']
  //   })
  // }
  // async updateProcedures(id: number, procedureDto: UpdateProcedureDto): Promise<ProceduresEntity | null> {
  //   const procedure = await this.getProcedureById(id);
  //   if (!procedure) {
  //     throw new HttpException(
  //       `Procedure with id ${id} not found`,
  //       HttpStatus.NOT_FOUND,
  //     );
  //   }
  //   const updatedData = {
  //     title: procedureDto.title ?? procedure.title,
  //     description: procedureDto.description ?? procedure.description,
  //     status: procedureDto.status ?? procedure.status,
  //     requiredFiles: procedureDto.requiredFiles ?? procedure.requiredFiles ?? undefined,
  //     uploadedFiles: procedureDto.uploadedFiles ?? procedure.uploadedFiles ?? undefined,
  //     department: procedureDto.department ? { id: procedureDto.department } : procedure.department,
  //     subdepartment: procedureDto.subdepartment ? { id: procedureDto.subdepartment } : procedure.subdepartment,
  //     user: procedureDto.user ? { id: procedureDto.user } : procedure.user,
  //     staff: procedureDto.staff ? { id: procedureDto.staff } : procedure.staff,
  //   };
    
  //   await this.proceduresRepository.save(updatedData);
  //   return this.getProcedureByIdWithAllRelations(id)
    
  // }
  

  // async deleteProceduresById(id: number): Promise<void> {
  //   await this.proceduresRepository.delete(id);
  // }
}
