import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateAppointmentDto } from '../domain/dto/create-appointment.dto';
import { AppointmentRepositoryImpl } from '../infrastructure/repositories/appointments.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import { AppointmentEntity} from '../domain/entities/appointment.entity';
import { StaffRepositoryImpl } from 'src/staff/infrastructure/repositories/staff.repository.impl';
import { ProceduresRepositoryImpl } from 'src/procedures/infrastructure/repositories/procedures.repository.impl';

@Injectable()
export class CreateAppointmentCase {
  constructor(
    private readonly procedureRepository: ProceduresRepositoryImpl,
    private readonly userRepository: UserRepositoryImpl,
    private readonly staffRepository: StaffRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
    private readonly appointmentRepository: AppointmentRepositoryImpl
  ) {}

  private generateRandomCode(length = 5): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';

    for (let i = 0; i < length; i++) {
      code += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    return code;
  }
  private async generateUniqueCode(): Promise<string> {
    let code: string;
    while (true) {
      code = this.generateRandomCode();
      const exists = await this.appointmentRepository.getAppointmentByCode(code);
      if (!exists) break; 
    }
  
    return code;
  }
  async execute(appointmentDto: CreateAppointmentDto): Promise<AppointmentEntity> {
    const department = await this.departmentRepository.getDepartmentById(
      appointmentDto.department,
    );
    if (!department) {
      throw new HttpException('Department not found', HttpStatus.NOT_FOUND);
    }

    const user = await this.userRepository.getUserById(appointmentDto.user);
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    const staff = await this.staffRepository.getStaffById(appointmentDto.staff);
    if (!staff) {
      throw new HttpException('Staff not found', HttpStatus.NOT_FOUND);
    }

    const subdepartment =
      await this.subDepartmentRepository.getSubDepartmentById(
        appointmentDto.subdepartment,
      );
    if (!subdepartment) {
      throw new HttpException('Subdeparment not found', HttpStatus.NOT_FOUND);
    }

    const procedure = await this.procedureRepository.getProcedureById(appointmentDto.procedure)
    if(!procedure){
      throw new HttpException('Procedure not found', HttpStatus.NOT_FOUND);
    }

    if (subdepartment.department?.id !== department.id) {
      throw new HttpException(
        'Subdepartment does not belong to the specified department',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (
      staff.department?.id !== department.id ||
      staff.subdepartment?.id !== subdepartment.id
    ) {
      throw new HttpException(
        'Staff does not belong to the specified department or subdepartment',
        HttpStatus.BAD_REQUEST,
      );
    }

    const code = await this.generateUniqueCode();

    const appointment = await this.appointmentRepository.createAppointment({
      ...appointmentDto,
      code,
      department: department.id,
      user: user?.id,
      staff: staff.id,
      subdepartment: subdepartment.id,
      procedure:procedure.id
    });

    if (!appointment) {
      throw new HttpException(
        'Cannot create appointment',
        HttpStatus.BAD_REQUEST,
      );
    }
    return appointment;
  }
}
