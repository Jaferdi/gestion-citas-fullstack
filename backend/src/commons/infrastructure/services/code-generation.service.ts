import { Injectable } from '@nestjs/common';
import { AppointmentRepositoryImpl } from 'src/appointments/infrastructure/repositories/appointments.repository.impl';
import { DepartamentRepositoryImpl } from 'src/departament/infrastructure/repositories/departament.repository.impl';
import { SubDepartmentRepositoryImpl } from 'src/subdepartment/infrastructure/repositories/subDepartment.repository.impl';
@Injectable()
export class CodeGenerationService {
  constructor(
    private readonly appointmentRepository: AppointmentRepositoryImpl,
    private readonly departmentRepository: DepartamentRepositoryImpl,
    private readonly subDepartmentRepository: SubDepartmentRepositoryImpl,
  ) {}

  generateRandomCode(length = 5): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';

    for (let i = 0; i < length; i++) {
      code += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return code;
  }

  async codeExist(code: string, repository: any): Promise<boolean> {
    const entity = await repository.findOne({ where: { code } });
    return entity ? true : false;
  }

  async generateUniqueCode(
    typeRepository: 'appointment' | 'department' | 'subdepartment',
  ): Promise<string> {
    let code: string;
    let repository: any;

    if (typeRepository === 'appointment') {
      repository = this.appointmentRepository;
    } else if (typeRepository === 'department') {
      repository = this.departmentRepository;
    } else if (typeRepository === 'subdepartment') {
      repository = this.subDepartmentRepository;
    }

    if (!repository) {
      throw new Error(`Unsupported type: ${typeRepository}`);
    }
    while (true) {
      code = this.generateRandomCode();
      const exists = await this.codeExist(code, repository);
      if (!exists) break;
    }

    return code;
  }
}
